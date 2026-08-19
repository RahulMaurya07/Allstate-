import * as XLSX from 'xlsx';
import { ReraProject, ReraPromoter, ReraLocation, ReraFinancial, ReraDocument, FailedRecord } from '../types';

export function generateReraExcelWorkbook(
  projects: ReraProject[],
  promoters: ReraPromoter[],
  locations: ReraLocation[],
  financials: ReraFinancial[],
  documents: ReraDocument[],
  failedRecords: FailedRecord[]
): ArrayBuffer {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Summary Statistics
  const stateCounts: Record<string, number> = {};
  projects.forEach(p => {
    stateCounts[p.state] = (stateCounts[p.state] || 0) + 1;
  });

  const summaryData = [
    ['ALL-INDIA RERA AUTOMATED SCRAPING REPORT'],
    ['Generated Date', new Date().toLocaleString()],
    ['Total Projects Scraped', projects.length],
    ['Total Promoters Extracted', promoters.length],
    ['Total Document Links Discovered', documents.length],
    ['Failed Records Logged', failedRecords.length],
    [''],
    ['PROJECT DISTRIBUTION BY STATE'],
    ['State Name', 'Scraped Projects Count']
  ];

  Object.entries(stateCounts).forEach(([st, count]) => {
    summaryData.push([st, count]);
  });

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  // Sheet 2: Projects
  const projectRows = projects.map(p => ({
    'Project ID': p.id,
    'Registration Number': p.registrationNumber,
    'Project Name': p.projectName,
    'State': p.state,
    'District': p.district,
    'City/Town': p.city,
    'Registration Status': p.registrationStatus,
    'Registration Date': p.registrationDate,
    'Expiry Date': p.expiryDate,
    'Project Type': p.projectType,
    'Category': p.category,
    'Stage': p.projectStage,
    'Total Land Area (Sq Mtr)': p.totalLandAreaSqMtr,
    'Total Units': p.totalUnits,
    'Towers': p.towersCount,
    'Floors': p.floorsCount,
    'Parking Spaces': p.parkingSpaces,
    'Amenities': p.amenities.join(', '),
    'Description': p.description,
    'Architect Name': p.architectName || 'N/A',
    'Architect Contact Number': p.architectContact || 'N/A',
    'Structural Engineer Name': p.structuralEngineerName || 'N/A',
    'Structural Engineer Contact': p.structuralEngineerContact || 'N/A',
    'Contractor / Builder Name': p.contractorName || 'N/A',
    'Contractor Contact Number': p.contractorContact || 'N/A',
    'Chartered Accountant (CA)': p.caName || 'N/A',
    'CA Contact Number': p.caContact || 'N/A',
    'RERA Page URL': p.projectPageUrl,
    'Scraped At': p.scrapedAt
  }));
  const wsProjects = XLSX.utils.json_to_sheet(projectRows);
  XLSX.utils.book_append_sheet(wb, wsProjects, 'Projects');

  // Sheet 3: Technical Consultants & Certificate Signatories
  const consultantRows = projects.map(p => ({
    'Project ID': p.id,
    'Registration Number': p.registrationNumber,
    'Project Name': p.projectName,
    'State': p.state,
    'Architect Name': p.architectName || 'N/A',
    'Architect Contact Number & Email': p.architectContact || 'N/A',
    'Structural Engineer Name': p.structuralEngineerName || 'N/A',
    'Structural Engineer Contact': p.structuralEngineerContact || 'N/A',
    'Contractor / Construction Agency': p.contractorName || 'N/A',
    'Contractor Contact Number': p.contractorContact || 'N/A',
    'Chartered Accountant (CA)': p.caName || 'N/A',
    'CA Contact': p.caContact || 'N/A',
    'Extraction Source': 'Architect Certificate (Form 1), Structural Eng Certificate (Form 2), CA Certificate (Form 3)'
  }));
  const wsConsultants = XLSX.utils.json_to_sheet(consultantRows);
  XLSX.utils.book_append_sheet(wb, wsConsultants, 'Technical Consultants');

  // Sheet 3: Promoters
  const promoterRows = promoters.map(pr => ({
    'Project ID': pr.projectId,
    'Registration Number': pr.registrationNumber,
    'Promoter / Builder Name': pr.promoterName,
    'Company Type': pr.companyType,
    'CIN': pr.cin,
    'GSTIN': pr.gstin,
    'PAN': pr.pan,
    'Office Address': pr.address,
    'Phone Number': pr.phone,
    'Email Address': pr.email,
    'Website': pr.website,
    'Past Projects Count': pr.pastProjectsCount
  }));
  const wsPromoters = XLSX.utils.json_to_sheet(promoterRows);
  XLSX.utils.book_append_sheet(wb, wsPromoters, 'Promoters');

  // Sheet 4: Location & GIS
  const locationRows = locations.map(loc => ({
    'Project ID': loc.projectId,
    'State': loc.state,
    'District': loc.district,
    'City': loc.city,
    'Village / Taluka': loc.villageTaluka,
    'Locality': loc.locality,
    'Survey Number': loc.surveyNumber,
    'Pincode': loc.pincode,
    'Latitude': loc.latitude,
    'Longitude': loc.longitude,
    'Full Site Address': loc.fullAddress
  }));
  const wsLocation = XLSX.utils.json_to_sheet(locationRows);
  XLSX.utils.book_append_sheet(wb, wsLocation, 'Location');

  // Sheet 5: Financials
  const financialRows = financials.map(f => ({
    'Project ID': f.projectId,
    'Estimated Cost (Rs Lakhs)': f.estimatedCostLakhs,
    'Construction Cost (Rs Lakhs)': f.constructionCostLakhs,
    'Land Cost (Rs Lakhs)': f.landCostLakhs,
    'Total Project Value (Rs Crores)': f.totalProjectValueCr,
    'Encumbrances Declared': f.encumbrancesDeclared ? 'YES' : 'NO',
    'Encumbrance Details': f.encumbranceDetails
  }));
  const wsFinancials = XLSX.utils.json_to_sheet(financialRows);
  XLSX.utils.book_append_sheet(wb, wsFinancials, 'Financials');

  // Sheet 6: Documents
  const documentRows = documents.map(d => ({
    'Document ID': d.id,
    'Project ID': d.projectId,
    'Project Name': d.projectName,
    'Document Category': d.docCategory,
    'File Title': d.docTitle,
    'File Type': d.fileType,
    'File Size (MB)': d.fileSizeMb,
    'Downloaded Status': d.downloaded ? 'Downloaded' : 'Pending',
    'Local Saved Path': d.localPath || '',
    'Original File URL': d.fileUrl
  }));
  const wsDocuments = XLSX.utils.json_to_sheet(documentRows);
  XLSX.utils.book_append_sheet(wb, wsDocuments, 'Documents');

  // Sheet 7: Failed Records
  const failedRows = failedRecords.map(fr => ({
    'Log ID': fr.id,
    'State': fr.state,
    'Page Number': fr.pageNumber,
    'Project Reference': fr.projectRef,
    'Error Category': fr.errorCategory,
    'Failure Step': fr.step,
    'Error Details': fr.errorReason,
    'Retry Count': fr.retryCount,
    'Timestamp': fr.timestamp,
    'Resolved': fr.resolved ? 'YES' : 'NO'
  }));
  const wsFailed = XLSX.utils.json_to_sheet(failedRows);
  XLSX.utils.book_append_sheet(wb, wsFailed, 'Failed Records');

  // Write array buffer
  const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  return excelBuffer;
}

export function downloadExcelFile(buffer: ArrayBuffer, filename: string = 'India_RERA_Master_Scraped_Data.xlsx') {
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
