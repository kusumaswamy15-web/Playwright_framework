import exceljs from "exceljs";

export async function readExcelFile(filePath: string, sheetName: string) {
    const workbook = new exceljs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheetName);
    const data: any[] = [];

    worksheet?.eachRow((row) => {
        const rowData: any = {};
        row.eachCell((cell) => {
            rowData[cell.address] = cell.value;
        });
        data.push(rowData);
    });

    return data;
}

export async function getrowvalues(filePath: string, sheetName: string, rownumber: number) {
    const workbook = new exceljs.Workbook();
    await workbook.xlsx.readFile(filePath)
    let worksheet = workbook.getWorksheet(sheetName);
    let row= worksheet?.getRow(rownumber);

    let rowData: any[] = [];
    row?.eachCell((cell) => {
        rowData.push(cell.toString());
    });
    return rowData;
}