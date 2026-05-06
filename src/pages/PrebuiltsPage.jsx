import { prebuilts } from '../data/prebuilts';
import PrebuiltCard from '../components/PrebuiltCard';

export default function PrebuiltsPage({ build, onAdd }) {
  return (
    <div className="w-full px-4 sm:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Nexus <span className="neon-text">Pre-Builts</span>
        </h1>
        <p className="text-xl text-gray-400">
          Skip the builder and jump straight into the game. Our expert technicians have crafted perfectly balanced systems for every tier of performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {prebuilts.map(pc => (
          <PrebuiltCard 
            key={pc.id} 
            prebuilt={pc} 
            isAdded={build.Prebuilt?.id === pc.id}
            onAdd={(p) => onAdd('Prebuilt', p)}
          />
        ))}
      </div>
    </div>
  );
}
