import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportJSON = (conv: any) => {
  const blob = new Blob([JSON.stringify(conv, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `conversation_${conv.id}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportMarkdown = (conv: any) => {
  const query = conv.query || "Untitled";
  let md = `# Conversation: ${query}\n\n`;
  md += `**Timestamp**: ${conv.timestamp}\n`;
  md += `**Turns**: ${conv.turnCount || 0}\n\n`;
  md += `## Messages\n`;
  (conv.messages || []).forEach((m: any) => {
    md += `- **${m.role}**: ${m.content}\n`;
  });
  md += `\n## Recommendations\n`;
  (conv.results || []).forEach((r: any) => {
    md += `- [${r.name}](${r.url}) (${r.test_type})\n`;
  });
  const blob = new Blob([md], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `conversation_${conv.id}.md`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportPDF = (conv: any) => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Conversation Report", 14, 22);
  doc.setFontSize(10);
  const query = conv.query || "Untitled";
  doc.text(`Query: ${query}`, 14, 32);
  doc.text(`Timestamp: ${conv.timestamp}`, 14, 38);
  
  const rows = (conv.messages || []).map((m: any) => [m.role, m.content]);
  autoTable(doc, {
    head: [["Role", "Content"]],
    body: rows,
    startY: 45,
    styles: { fontSize: 8, cellPadding: 2 },
    columnStyles: { 0: { cellWidth: 20 }, 1: { cellWidth: 150 } }
  });
  
  doc.save(`conversation_${conv.id}.pdf`);
};