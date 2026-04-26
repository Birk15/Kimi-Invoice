import { useState } from "react";
import jsPDF from "jspdf";

export default function InvoiceApp() {
  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState([{ name: "" }]);
  const [amount, setAmount] = useState(0);

  function getInitials(name) {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  }

  function formatDateShort(date) {
    const d = new Date(date);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = String(d.getFullYear()).slice(-2);

    return `${day}${month}${year}`;
  }

  const addDate = () => {
    setItems([...items, { name: "", price: 3 }]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = field === "name" ? value : Number(value);
    setItems(updated);
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    // HEADER LINKS
    doc.setFontSize(18);
    doc.text("Tennisschule Matthias Voigt", 10, 15);

    doc.setFontSize(14);
    doc.text("Kimi Throm", 10, 25);
    doc.text("Rechnung", 10, 35);

    let initials = getInitials(customer);
    let rechnugsnummer = `${initials}-${formatDateShort(new Date())}`;

    let date1 = items[0].name;
    let date2 = items[items.length - 1].name;

    doc.setFontSize(11); // kleiner!
    doc.text("Datum: " + new Date().toLocaleDateString(), 165, 18);
    doc.text(date1 + " - " + date2, 165, 25);
    doc.text(customer, 165, 32);
    doc.text(`Nr.: ${rechnugsnummer}`, 165, 39);

    // Kunde
    doc.setFontSize(12);

    // POSITIONEN
    let y = 120;
    let price = 18 / amount;

    items.forEach((item, i) => {
      doc.text(item.name, 10, y);
      doc.text(`${price}€`, 170, y, { align: "right" });

      doc.line(10, y + 2, 190, y + 2);

      y += 10;
    });

    let total = items.reduce((sum) => sum + price, 0);

    // SUMME
    doc.setFontSize(13);
    doc.text("Zu zahlen:", 10, y);
    doc.text(`${total}€`, 170, y, { align: "right" });

    doc.text(
      "Der Preis pro Trainingsstunde liegt bei 18€, dieser wird durch die Anzahl an Kindern der",
      10,
      y + 50,
    );

    doc.text(
      "Trainingsgruppe geteilt. bei Abwesenheit muss auch gezahlt werden, es sei denn es sind Ferien.",
      10,
      y + 55,
    );

    doc.text("Mit freundlichen Grüßen", 10, y + 65);
    doc.text("Kimi Throm", 10, y + 75);

    doc.save("rechnung.pdf");
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Rechnung erstellen</h1>

        <select
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          className="input"
        >
          <option value="">Bitte wählen</option>
          <option value="Thea Schlachter">Thea Schlachter</option>
          <option value="Leo Huber">Leo Huber</option>
          <option value="Clara Menges">Clara Menges</option>
          <option value="Greta Allecotte">Greta Allecotte</option>
          <option value="Nele Becker">Nele Becker</option>
          <option value="Tilda Grüber">Tilda Grüber</option>
          <option value="Evelyn König">Evelyn König</option>
          <option value="Johana Hofherr">Johana Hofherr</option>
          <option value="Noah Limpert">Noah Limpert</option>
        </select>

        <input
          className="input"
          placeholder="Oder Kundenname eingeben"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />

        <div className="list">
          {items.map((item, index) => (
            <div key={index} className="list-item">
              <input
                type="date"
                className="input blue"
                value={item.name}
                onChange={(e) => updateItem(index, "name", e.target.value)}
              />
            </div>
          ))}
        </div>

        <input
          className="input"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="button-group">
          <button className="btn secondary" onClick={addDate}>
            + Datum hinzufügen
          </button>

          <button className="btn primary" onClick={generatePDF}>
            PDF herunterladen
          </button>
        </div>
      </div>
    </div>
  );
}
