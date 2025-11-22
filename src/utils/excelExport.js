import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { formatDate } from './helpers';

export const exportToExcel = async (entries, filenamePrefix = 'job-applications') => {
    // Create a new workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Applications');

    // Define columns
    worksheet.columns = [
        { header: 'Company', key: 'company', width: 25 },
        { header: 'Position', key: 'position', width: 30 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Date Applied', key: 'dateApplied', width: 15 },
        { header: 'Salary', key: 'salary', width: 15 },
        { header: 'Location', key: 'location', width: 20 },
        { header: 'Next Step', key: 'nextStep', width: 25 },
        { header: 'Progress', key: 'progress', width: 15 },
        { header: 'Link', key: 'link', width: 30 },
        { header: 'Notes', key: 'notes', width: 40 },
    ];

    // Add data
    entries.forEach((entry) => {
        const progress = entry.applicationSteps
            ? `${entry.applicationSteps.filter((s) => s.status === 'completed').length}/${entry.applicationSteps.length}`
            : '0/0';

        worksheet.addRow({
            company: entry.company,
            position: entry.position,
            status: entry.status.charAt(0).toUpperCase() + entry.status.slice(1),
            dateApplied: formatDate(entry.dateApplied),
            salary: entry.salary || '',
            location: entry.location || '',
            nextStep: entry.nextStep || '',
            progress: progress,
            link: entry.applicationLink || '',
            notes: entry.notes || '',
        });
    });

    // Style the header row
    const headerRow = worksheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
    headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF3B82F6' }, // Blue-500
    };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };
    headerRow.height = 30;

    // Style data rows
    worksheet.eachRow((row, rowNumber) => {
        if (rowNumber > 1) {
            row.alignment = { vertical: 'middle', wrapText: true };

            // Status coloring
            const statusCell = row.getCell('status');
            const status = statusCell.value?.toString().toLowerCase();

            if (status === 'offer') {
                statusCell.font = { color: { argb: 'FF10B981' }, bold: true }; // Emerald
            } else if (status === 'rejected') {
                statusCell.font = { color: { argb: 'FFEF4444' } }; // Red
            } else if (status === 'interviewing') {
                statusCell.font = { color: { argb: 'FFA855F7' } }; // Purple
            }
        }
    });

    // Add a second sheet for detailed steps
    const stepsSheet = workbook.addWorksheet('Detailed Steps');
    stepsSheet.columns = [
        { header: 'Company', key: 'company', width: 25 },
        { header: 'Position', key: 'position', width: 30 },
        { header: 'Step', key: 'step', width: 25 },
        { header: 'Date', key: 'date', width: 15 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Notes', key: 'notes', width: 40 },
    ];

    // Style steps header
    const stepsHeader = stepsSheet.getRow(1);
    stepsHeader.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    stepsHeader.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF64748B' }, // Slate-500
    };

    // Add steps data
    entries.forEach((entry) => {
        if (entry.applicationSteps && entry.applicationSteps.length > 0) {
            entry.applicationSteps.forEach((step) => {
                stepsSheet.addRow({
                    company: entry.company,
                    position: entry.position,
                    step: step.title,
                    date: formatDate(step.date),
                    status: step.status,
                    notes: step.notes || '',
                });
            });
        }
    });

    // Generate buffer
    const buffer = await workbook.xlsx.writeBuffer();

    // Create blob and save
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${filenamePrefix}_${timestamp}.xlsx`;

    saveAs(blob, filename);

    return filename;
};
