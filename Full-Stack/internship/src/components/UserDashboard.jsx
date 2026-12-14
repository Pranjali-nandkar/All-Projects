import InternshipCard from './InternshipCard';

const internships = [
  ...Array(5).fill({ title: 'Data Science Internship', category: 'Data Science' }),
  ...Array(5).fill({ title: 'AIML Internship', category: 'AIML' }),
  ...Array(5).fill({ title: 'Web Development Internship', category: 'Web Development' }),
];

export default function UserDashboard() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Available Internships</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {internships.map((intern, idx) => (
          <InternshipCard key={idx} title={intern.title} category={intern.category} />
        ))}
      </div>
    </div>
  );
}