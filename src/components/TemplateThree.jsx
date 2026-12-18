function TemplateThree({
  name, guardian, mother, dob, gender, languages, place, mobile, email,
  objective, education = [], strengths = [], hobbies = [], certificates = [],
  declaration = "I hereby declare that all the information furnished above is true to the best of my knowledge and belief.",
}) {
  const hasPersonal = guardian || mother || dob || gender || languages || hobbies.length;
  const hasStrengths = strengths.some(Boolean);
  const hasCertificates = certificates.some(Boolean);
  const rows = education.filter((edu) => edu.level || edu.specialization || edu.institution || edu.board || edu.year || edu.score);

  return (
    <div className="template-three" style={paperStyle}>
      <header className="template-three-header">
        <h2>{name || "Your Name"}</h2>
        <div className="template-three-contact">
          {place && <span><strong>Place:</strong> {place}</span>}
          <div className="template-three-contact-right">
            {mobile && <span><strong>Mobile:</strong> {mobile}</span>}
            {email && <span><strong>Email:</strong> {email}</span>}
          </div>
        </div>
      </header>

      {objective && <section className="template-three-section">
        <h3>Career Objective</h3>
        <p className="template-three-justify">{objective}</p>
      </section>}

      {rows.length > 0 && <section className="template-three-section">
        <h3>Educational Qualifications</h3>
        <table className="template-three-table">
          <colgroup>
            <col style={{ width: "15%" }} /><col style={{ width: "17%" }} />
            <col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "18%" }} />
          </colgroup>
          <thead><tr><th>Level</th><th>Specialization</th><th>Institution</th><th>Board / University</th><th>Year / Score</th></tr></thead>
          <tbody>{rows.map((edu, i) => <tr key={i}>
            <td>{edu.level || "-"}</td><td>{edu.specialization || "-"}</td>
            <td>{edu.institution || "-"}</td><td>{edu.board || "-"}</td>
            <td>{[edu.year, edu.score].filter(Boolean).join(" / ") || "-"}</td>
          </tr>)}</tbody>
        </table>
      </section>}

      {(hasStrengths || hasCertificates) && <div className="template-three-two-col">
        {hasStrengths && <section className="template-three-section">
          <h3>Strengths</h3><ul>{strengths.filter(Boolean).map((item, i) => <li key={i}>{item}</li>)}</ul>
        </section>}
        {hasCertificates && <section className="template-three-section">
          <h3>Certificates</h3><ul>{certificates.filter(Boolean).map((item, i) => <li key={i}>{item}</li>)}</ul>
        </section>}
      </div>}

      {hasPersonal && <section className="template-three-section template-three-personal">
        <h3>Personal Details</h3>
        <div className="template-three-details">
          {guardian && <><strong>Father’s Name</strong><span>{guardian}</span></>}
          {mother && <><strong>Mother’s Name</strong><span>{mother}</span></>}
          {dob && <><strong>Date of Birth</strong><span>{dob}</span></>}
          {gender && <><strong>Gender</strong><span>{gender}</span></>}
          {languages && <><strong>Languages Known</strong><span>{languages}</span></>}
          {hobbies.length > 0 && <><strong>Hobbies</strong><span>{hobbies.join(", ")}</span></>}
        </div>
      </section>}

      {declaration && <section className="template-three-section template-three-declaration">
        <h3>Declaration</h3><p className="template-three-justify">{declaration}</p>
        {name && <p className="template-three-signature"><strong>{name}</strong></p>}
      </section>}
    </div>
  );
}

const paperStyle = {
  boxSizing: "border-box", width: "100%", maxWidth: "800px", margin: "0 auto",
  border: "1px solid #ccc", padding: "18px 20px", borderRadius: "8px",
  background: "#fff", color: "#20283a", fontFamily: "Arial, sans-serif",
  fontSize: "12px", lineHeight: 1.35, overflowWrap: "anywhere",
};

export default TemplateThree;
