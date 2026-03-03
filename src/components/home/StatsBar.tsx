import Container from '@/components/layout/Container';
import { stats } from '@/lib/data';

export default function StatsBar() {
  return (
    <section className="bg-white py-12 border-b border-gray-200">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="font-heading font-black text-4xl text-future-blue mb-1">{stat.value}</h3>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
