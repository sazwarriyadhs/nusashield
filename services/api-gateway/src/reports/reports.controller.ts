import {
  BadRequestException,
  Controller,
  Get,
  Query,
  Res,
} from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import { Response } from "express";
import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import { existsSync } from "fs";
import { join } from "path";

type ReportType = "events" | "alerts";
type Language = "id" | "en";

@Controller("reports")
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}

  private parseFilters(query: {
    from?: string;
    to?: string;
    language?: string;
  }) {
    const from = query.from ? new Date(query.from) : undefined;
    const to = query.to ? new Date(query.to) : undefined;

    if (from && Number.isNaN(from.getTime())) {
      throw new BadRequestException("Invalid from date.");
    }
    if (to && Number.isNaN(to.getTime())) {
      throw new BadRequestException("Invalid to date.");
    }
    if (from && to && from > to) {
      throw new BadRequestException("Start date must be before end date.");
    }

    if (to) {
      to.setHours(23, 59, 59, 999);
    }

    return {
      from,
      to,
      language: query.language === "en" ? "en" as Language : "id" as Language,
    };
  }

  private async getData(type: ReportType, query: {
    from?: string;
    to?: string;
    language?: string;
  }) {
    const filters = this.parseFilters(query);
    const dateFilter = {
      ...(filters.from ? { gte: filters.from } : {}),
      ...(filters.to ? { lte: filters.to } : {}),
    };

    if (type === "events") {
      const items = await this.prisma.securityEvent.findMany({
        where: Object.keys(dateFilter).length
          ? { occurredAt: dateFilter }
          : {},
        orderBy: { occurredAt: "desc" },
        take: 10000,
        select: {
          id: true,
          source: true,
          eventType: true,
          severity: true,
          description: true,
          occurredAt: true,
        },
      });
      return { items, filters };
    }

    const items = await this.prisma.securityAlert.findMany({
      where: Object.keys(dateFilter).length
        ? { createdAt: dateFilter }
        : {},
      orderBy: { createdAt: "desc" },
      take: 10000,
      select: {
        id: true,
        title: true,
        description: true,
        severity: true,
        status: true,
        createdAt: true,
        resolvedAt: true,
      },
    });
    return { items, filters };
  }

  private labels(language: Language) {
    return language === "en"
      ? {
          title: "NusaShield BANKGUARD AI",
          events: "Security Events Report",
          alerts: "Security Alerts Report",
          generated: "Generated",
          period: "Reporting Period",
          total: "Total Records",
          id: "Record ID",
          source: "Source",
          event: "Event Type",
          titleColumn: "Title",
          description: "Description",
          severity: "Severity",
          status: "Status",
          date: "Date",
          resolved: "Resolved At",
          confidential: "CONFIDENTIAL - AUTHORIZED USE ONLY",
          noPeriod: "All available dates",
        }
      : {
          title: "NusaShield BANKGUARD AI",
          events: "Laporan Peristiwa Keamanan",
          alerts: "Laporan Peringatan Keamanan",
          generated: "Dibuat",
          period: "Periode Laporan",
          total: "Total Data",
          id: "ID Data",
          source: "Sumber",
          event: "Jenis Peristiwa",
          titleColumn: "Judul",
          description: "Deskripsi",
          severity: "Tingkat Keparahan",
          status: "Status",
          date: "Tanggal",
          resolved: "Waktu Penyelesaian",
          confidential: "RAHASIA - HANYA UNTUK PENGGUNA BERWENANG",
          noPeriod: "Seluruh tanggal yang tersedia",
        };
  }

  @Get("security-events.xlsx")
  async eventsExcel(
    @Query() query: { from?: string; to?: string; language?: string },
    @Res() response: Response,
  ) {
    return this.exportExcel("events", query, response);
  }

  @Get("security-alerts.xlsx")
  async alertsExcel(
    @Query() query: { from?: string; to?: string; language?: string },
    @Res() response: Response,
  ) {
    return this.exportExcel("alerts", query, response);
  }

  @Get("security-events.pdf")
  async eventsPdf(
    @Query() query: { from?: string; to?: string; language?: string },
    @Res() response: Response,
  ) {
    return this.exportPdf("events", query, response);
  }

  @Get("security-alerts.pdf")
  async alertsPdf(
    @Query() query: { from?: string; to?: string; language?: string },
    @Res() response: Response,
  ) {
    return this.exportPdf("alerts", query, response);
  }

  private async exportExcel(
    type: ReportType,
    query: { from?: string; to?: string; language?: string },
    response: Response,
  ) {
    const { items, filters } = await this.getData(type, query);
    const labels = this.labels(filters.language);
    const workbook = new ExcelJS.Workbook();

    workbook.creator = "NusaShield BANKGUARD AI";
    workbook.created = new Date();
    workbook.subject = labels[type];
    workbook.title = labels[type];

    const summary = workbook.addWorksheet("Summary");
    summary.columns = [
      { header: "Metric", key: "metric", width: 30 },
      { header: "Value", key: "value", width: 30 },
    ];
    summary.addRows([
      { metric: labels.title, value: labels[type] },
      { metric: labels.generated, value: new Date().toISOString() },
      {
        metric: labels.period,
        value: `${filters.from?.toISOString() ?? "—"} - ${filters.to?.toISOString() ?? "—"}`,
      },
      { metric: labels.total, value: items.length },
      { metric: labels.confidential, value: "" },
    ]);
    summary.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    summary.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0B1424" },
    };

    const sheet = workbook.addWorksheet(
      type === "events" ? "Security Events" : "Security Alerts",
    );

    if (type === "events") {
      sheet.columns = [
        { header: labels.id, key: "id", width: 38 },
        { header: labels.source, key: "source", width: 24 },
        { header: labels.event, key: "eventType", width: 28 },
        { header: labels.severity, key: "severity", width: 16 },
        { header: labels.description, key: "description", width: 55 },
        { header: labels.date, key: "occurredAt", width: 25 },
      ];
      sheet.addRows(items.map((item: any) => ({
        ...item,
        occurredAt: item.occurredAt.toISOString(),
      })));
    } else {
      sheet.columns = [
        { header: labels.id, key: "id", width: 38 },
        { header: labels.titleColumn, key: "title", width: 32 },
        { header: labels.description, key: "description", width: 55 },
        { header: labels.severity, key: "severity", width: 16 },
        { header: labels.status, key: "status", width: 20 },
        { header: labels.date, key: "createdAt", width: 25 },
        { header: labels.resolved, key: "resolvedAt", width: 25 },
      ];
      sheet.addRows(items.map((item: any) => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
        resolvedAt: item.resolvedAt?.toISOString() ?? "",
      })));
    }

    sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    sheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0B1424" },
    };
    sheet.views = [{ state: "frozen", ySplit: 1 }];
    sheet.autoFilter = {
      from: "A1",
      to: { row: 1, column: sheet.columnCount },
    };

    const buffer = await workbook.xlsx.writeBuffer();
    const filename = `nusashield-${type}-${Date.now()}.xlsx`;

    response.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    response.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}"`,
    );
    response.send(Buffer.from(buffer));
  }

  private async exportPdf(
    type: ReportType,
    query: { from?: string; to?: string; language?: string },
    response: Response,
  ) {
    const { items, filters } = await this.getData(type, query);
    const labels = this.labels(filters.language);
    const isEvents = type === "events";

    response.setHeader("Content-Type", "application/pdf");
    response.setHeader(
      "Content-Disposition",
      `attachment; filename="nusashield-${type}-${Date.now()}.pdf"`,
    );

    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margins: { top: 42, bottom: 42, left: 38, right: 38 },
      bufferPages: true,
      info: {
        Title: labels[type],
        Author: "NusaShield BANKGUARD AI",
        Subject: labels.confidential,
      },
    });

    doc.pipe(response);

    const logoPath = join(
      process.cwd(),
      "../../apps/security-dashboard/public/branding/nusashield-bankguard-gold.png",
    );

    if (existsSync(logoPath)) {
      doc.image(logoPath, 38, 30, { fit: [115, 48] });
    }

    doc.fillColor("#0B1424").fontSize(20)
      .text(labels.title, 165, 35);
    doc.fontSize(13).fillColor("#087F5B")
      .text(labels[type], 165, 61);

    doc.moveTo(38, 91).lineTo(804, 91)
      .strokeColor("#C8A96B").lineWidth(1.5).stroke();

    doc.fillColor("#344054").fontSize(9);
    doc.text(`${labels.generated}: ${new Date().toISOString()}`, 38, 104);
    doc.text(
      `${labels.period}: ${filters.from?.toISOString() ?? labels.noPeriod} - ${filters.to?.toISOString() ?? ""}`,
      38,
      119,
    );
    doc.fontSize(11).fillColor("#0B1424")
      .text(`${labels.total}: ${items.length}`, 38, 140);

    const columns = isEvents
      ? [
          { title: labels.source, key: "source", width: 105 },
          { title: labels.event, key: "eventType", width: 125 },
          { title: labels.severity, key: "severity", width: 75 },
          { title: labels.description, key: "description", width: 300 },
          { title: labels.date, key: "occurredAt", width: 165 },
        ]
      : [
          { title: labels.titleColumn, key: "title", width: 145 },
          { title: labels.severity, key: "severity", width: 80 },
          { title: labels.status, key: "status", width: 100 },
          { title: labels.description, key: "description", width: 285 },
          { title: labels.date, key: "createdAt", width: 160 },
        ];

    const drawHeader = (y: number) => {
      let x = 38;
      doc.rect(38, y, 766, 23).fill("#0B1424");
      doc.fillColor("#FFFFFF").fontSize(8).font("Helvetica-Bold");
      for (const column of columns) {
        doc.text(column.title, x + 5, y + 7, {
          width: column.width - 10,
          lineBreak: false,
          ellipsis: true,
        });
        x += column.width;
      }
      return y + 23;
    };

    let y = drawHeader(164);
    doc.font("Helvetica").fontSize(7).fillColor("#344054");

    for (const item of items as any[]) {
      const values = isEvents
        ? [
            item.source,
            item.eventType,
            item.severity,
            item.description,
            item.occurredAt.toISOString(),
          ]
        : [
            item.title,
            item.severity,
            item.status,
            item.description,
            item.createdAt.toISOString(),
          ];

      const rowHeight = 31;
      if (y + rowHeight > 535) {
        doc.addPage();
        y = drawHeader(42);
        doc.font("Helvetica").fontSize(7).fillColor("#344054");
      }

      if (Math.floor(y / rowHeight) % 2 === 0) {
        doc.rect(38, y, 766, rowHeight).fill("#F5F7FA");
      }

      let x = 38;
      doc.fillColor("#344054");
      columns.forEach((column, index) => {
        const value = String(values[index] ?? "—").replace(/\s+/g, " ");
        doc.text(value, x + 5, y + 6, {
          width: column.width - 10,
          height: rowHeight - 8,
          ellipsis: true,
        });
        x += column.width;
      });

      y += rowHeight;
    }

    const range = doc.bufferedPageRange();
    for (let i = range.start; i < range.start + range.count; i++) {
      doc.switchToPage(i);
      doc.fontSize(8).fillColor("#667085");
      doc.text(
        `${labels.confidential}  |  ${i + 1}/${range.count}`,
        38,
        565,
        { width: 766, align: "center" },
      );
    }

    doc.end();
  }
}
