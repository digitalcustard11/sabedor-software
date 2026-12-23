import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

// Listed in display order (most senior first).
// "file" = the image file name without its extension.
const TEAM = [
  { file: "Mr. Aniruddha More Director", name: "Mr. Aniruddha More", role: "Director" },
  { file: "Mrs. Chetana More Director", name: "Mrs. Chetana More", role: "Director" },
  { file: "Prachi Salve - Manager", name: "Prachi Salve", role: "Manager" },
  { file: "Janhavi  Donde- Java Developer and Sr Faculty", name: "Janhavi Donde", role: "Senior Faculty & Java Developer" },
  { file: "Vaishanavi - HR Admin", name: "Vaishanavi", role: "HR Administrator" },
  { file: "Anushka - HR", name: "Anushka", role: "HR Executive" },
  { file: "Shruti Bore-HR", name: "Shruti Bore", role: "HR Executive" },
  { file: "Sakshi Mahajan-Admin", name: "Sakshi Mahajan", role: "Administrative Executive" },
];

// Ignores case, spaces, dots and hyphens when matching file names.
const key = (value = "") => value.toLowerCase().replace(/[^a-z0-9]/g, "");

function toProfile(member) {
  const index = TEAM.findIndex((t) => key(t.file) === key(member.name));

  if (index !== -1) {
    const { name, role } = TEAM[index];
    return { ...member, name, role, rank: index };
  }

  // New photos not listed above: "Name - Role.jpg" still works and shows last.
  const [name, ...rest] = member.name.split("-");
  return { ...member, name: name.trim(), role: rest.join("-").trim(), rank: TEAM.length };
}

const styles = `
.staff-grid.team-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.team-info { padding: 1rem 0.75rem 1.15rem; border-top: 3px solid var(--accent); }
.team-info .team-name {
  margin: 0 0 0.3rem;
  font-family: inherit;
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink);
}
.team-info .team-role {
  margin: 0 auto;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--accent-dark);
}
@media (max-width: 960px) {
  .staff-grid.team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
  .staff-grid.team-grid { grid-template-columns: 1fr; }
}
`;

export default function StaffTeam({ staff }) {
  const team = staff.map(toProfile).sort((a, b) => a.rank - b.rank);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className={`staff-grid team-grid ${poppins.className}`}>
        {team.map((member) => (
          <div key={member.id} className="staff-card">
            <div className="staff-photo-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={member.src}
                alt={member.role ? `${member.name}, ${member.role}` : member.name}
                loading="lazy"
              />
            </div>
            <div className="team-info">
              <h3 className="team-name">{member.name}</h3>
              {member.role && <p className="team-role">{member.role}</p>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
