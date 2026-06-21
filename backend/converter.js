import fs from 'fs';
import path from 'path';
import { PDFDocument, rgb } from 'pdf-lib';
import sharp from 'sharp';
import mammoth from 'mammoth';
import ExcelJS from 'exceljs';

export async function convertToPDF(inputPath, outputPath, mimetype) {
  const ext = path.extname(inputPath).toLowerCase();

  if (['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) {
    return convertImageToPDF(inputPath, outputPath);
  } else if (['.doc', '.docx'].includes(ext)) {
    return convertDocxToPDF(inputPath, outputPath);
  } else if (['.xls', '.xlsx'].includes(ext)) {
    return convertExcelToPDF(inputPath, outputPath);
  } else if (['.ppt', '.pptx'].includes(ext)) {
    return convertPptxToPDF(inputPath, outputPath);
  } else {
    throw new Error(`Unsupported file format: ${ext}`);
  }
}

async function convertImageToPDF(inputPath, outputPath) {
  try {
    const imageBuffer = fs.readFileSync(inputPath);
    const metadata = await sharp(imageBuffer).metadata();

    const pdfDoc = await PDFDocument.create();

    let image;
    try {
      image = await pdfDoc.embedPng(imageBuffer);
    } catch {
      image = await pdfDoc.embedJpeg(imageBuffer);
    }

    const page = pdfDoc.addPage([metadata.width, metadata.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: metadata.width,
      height: metadata.height,
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
  } catch (error) {
    throw new Error(`Failed to convert image: ${error.message}`);
  }
}

async function convertDocxToPDF(inputPath, outputPath) {
  try {
    const docBuffer = fs.readFileSync(inputPath);
    const result = await mammoth.extractRichText({ buffer: docBuffer });

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);

    const fontSize = 12;
    const lineHeight = 14;
    let yPosition = 750;
    const pageWidth = 595;
    const margin = 50;

    const text = result.value;
    const lines = text.split('\n');

    for (const line of lines) {
      if (yPosition < margin) {
        const newPage = pdfDoc.addPage([595, 842]);
        yPosition = 750;
      }
      page.drawText(line || ' ', {
        x: margin,
        y: yPosition,
        size: fontSize,
        color: rgb(0, 0, 0),
      });
      yPosition -= lineHeight;
    }

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
  } catch (error) {
    throw new Error(`Failed to convert DOCX: ${error.message}`);
  }
}

async function convertExcelToPDF(inputPath, outputPath) {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(inputPath);

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);

    let yPosition = 750;
    const margin = 50;
    const fontSize = 10;
    const lineHeight = 12;

    workbook.worksheets.forEach((worksheet, sheetIndex) => {
      if (sheetIndex > 0) {
        const newPage = pdfDoc.addPage([595, 842]);
        yPosition = 750;
      }

      let content = `Sheet: ${worksheet.name}\n\n`;
      worksheet.eachRow((row) => {
        content += row.values.join(' | ') + '\n';
      });

      const lines = content.split('\n');
      for (const line of lines) {
        if (yPosition < margin) {
          const newPage = pdfDoc.addPage([595, 842]);
          yPosition = 750;
        }
        page.drawText(line || ' ', {
          x: margin,
          y: yPosition,
          size: fontSize,
          color: rgb(0, 0, 0),
        });
        yPosition -= lineHeight;
      }
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
  } catch (error) {
    throw new Error(`Failed to convert Excel: ${error.message}`);
  }
}

async function convertPptxToPDF(inputPath, outputPath) {
  try {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);

    page.drawText('PowerPoint conversion', {
      x: 50,
      y: 750,
      size: 14,
      color: rgb(0, 0, 0),
    });

    page.drawText('PowerPoint files require LibreOffice or similar tool for full conversion.', {
      x: 50,
      y: 720,
      size: 12,
      color: rgb(100, 100, 100),
    });

    page.drawText('For production use, consider using LibreOffice or another PDF converter.', {
      x: 50,
      y: 700,
      size: 11,
      color: rgb(100, 100, 100),
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
  } catch (error) {
    throw new Error(`Failed to convert PowerPoint: ${error.message}`);
  }
}
