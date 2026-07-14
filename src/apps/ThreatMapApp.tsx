// @ts-nocheck
import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Extend THREE.Line as 'line_' to avoid conflict with SVG <line> type
extend({ Line_: THREE.Line });

/* ============================================================
   WIREFRAME GLOBE with latitude/longitude lines
   ============================================================ */
const WireframeGlobe = () => {
  const groupRef = useRef<THREE.Group>(null);

  const latLines = useMemo(() => {
    const lines: THREE.BufferGeometry[] = [];
    for (let lat = -80; lat <= 80; lat += 20) {
      const points: THREE.Vector3[] = [];
      const phi = (90 - lat) * (Math.PI / 180);
      for (let lng = 0; lng <= 360; lng += 5) {
        const theta = lng * (Math.PI / 180);
        points.push(new THREE.Vector3(
          2 * Math.sin(phi) * Math.cos(theta),
          2 * Math.cos(phi),
          2 * Math.sin(phi) * Math.sin(theta)
        ));
      }
      lines.push(new THREE.BufferGeometry().setFromPoints(points));
    }
    return lines;
  }, []);

  const lngLines = useMemo(() => {
    const lines: THREE.BufferGeometry[] = [];
    for (let lng = 0; lng < 360; lng += 20) {
      const points: THREE.Vector3[] = [];
      const theta = lng * (Math.PI / 180);
      for (let lat = -90; lat <= 90; lat += 5) {
        const phi = (90 - lat) * (Math.PI / 180);
        points.push(new THREE.Vector3(
          2 * Math.sin(phi) * Math.cos(theta),
          2 * Math.cos(phi),
          2 * Math.sin(phi) * Math.sin(theta)
        ));
      }
      lines.push(new THREE.BufferGeometry().setFromPoints(points));
    }
    return lines;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core sphere glow */}
      <mesh>
        <sphereGeometry args={[1.95, 32, 32]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.03} />
      </mesh>
      {/* Latitude lines */}
      {latLines.map((geo, i) => (
        <line_ key={`lat-${i}`} geometry={geo}>
          <lineBasicMaterial color="#06b6d4" transparent opacity={0.15} />
        </line_>
      ))}
      {/* Longitude lines */}
      {lngLines.map((geo, i) => (
        <line_ key={`lng-${i}`} geometry={geo}>
          <lineBasicMaterial color="#06b6d4" transparent opacity={0.1} />
        </line_>
      ))}
    </group>
  );
};

/* ============================================================
   DOTS representing key cities / nodes on the globe
   ============================================================ */
interface CityNode {
  name: string;
  lat: number;
  lng: number;
  threat: boolean;
}

const CITIES: CityNode[] = [
  { name: 'Washington DC', lat: 38.9, lng: -77.0, threat: false },
  { name: 'Moscow', lat: 55.7, lng: 37.6, threat: true },
  { name: 'Beijing', lat: 39.9, lng: 116.4, threat: true },
  { name: 'London', lat: 51.5, lng: -0.1, threat: false },
  { name: 'Tokyo', lat: 35.6, lng: 139.7, threat: false },
  { name: 'Berlin', lat: 52.5, lng: 13.4, threat: false },
  { name: 'São Paulo', lat: -23.5, lng: -46.6, threat: true },
  { name: 'Mumbai', lat: 19.0, lng: 72.8, threat: false },
  { name: 'Sydney', lat: -33.8, lng: 151.2, threat: false },
  { name: 'Lagos', lat: 6.5, lng: 3.3, threat: true },
  { name: 'Dubai', lat: 25.2, lng: 55.2, threat: false },
  { name: 'Singapore', lat: 1.3, lng: 103.8, threat: false },
  { name: 'Pyongyang', lat: 39.0, lng: 125.7, threat: true },
  { name: 'Tehran', lat: 35.6, lng: 51.3, threat: true },
  { name: 'Seoul', lat: 37.5, lng: 127.0, threat: false },
  { name: 'Toronto', lat: 43.6, lng: -79.3, threat: false },
];

const latLngToVec3 = (lat: number, lng: number, r: number): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
};

const CityNodes: React.FC<{ onCityClick: (city: CityNode) => void }> = ({ onCityClick }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {CITIES.map((city, i) => {
        const pos = latLngToVec3(city.lat, city.lng, 2.02);
        return (
          <group key={i} position={pos}>
            <mesh 
              onClick={(e) => {
                e.stopPropagation();
                onCityClick(city);
              }}
              onPointerOver={(e) => (document.body.style.cursor = 'pointer')}
              onPointerOut={(e) => (document.body.style.cursor = 'auto')}
            >
              <sphereGeometry args={[0.08, 16, 16]} /> {/* Slightly larger hit area */}
              <meshBasicMaterial color={city.threat ? '#ef4444' : '#22d3ee'} transparent opacity={0.8} />
            </mesh>
            {/* Glow ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.04, 0.06, 16]} />
              <meshBasicMaterial color={city.threat ? '#ef4444' : '#06b6d4'} transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/* ============================================================
   ANIMATED ATTACK ARCS between random cities
   ============================================================ */
const AttackArcs = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [arcs, setArcs] = useState<THREE.BufferGeometry[]>([]);

  useEffect(() => {
    const generateArcs = () => {
      const newArcs: THREE.BufferGeometry[] = [];
      const threatCities = CITIES.filter(c => c.threat);
      const safeCities = CITIES.filter(c => !c.threat);

      for (let i = 0; i < 12; i++) {
        const from = threatCities[Math.floor(Math.random() * threatCities.length)];
        const to = safeCities[Math.floor(Math.random() * safeCities.length)];
        const start = latLngToVec3(from.lat, from.lng, 2.03);
        const end = latLngToVec3(to.lat, to.lng, 2.03);
        const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.6 + Math.random() * 0.4);

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        newArcs.push(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)));
      }
      setArcs(newArcs);
    };

    generateArcs();
    const interval = setInterval(generateArcs, 4000);
    return () => clearInterval(interval);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {arcs.map((geo, i) => (
        <line_ key={i} geometry={geo}>
          <lineBasicMaterial color="#ef4444" transparent opacity={0.4 + (i % 3) * 0.15} linewidth={1} />
        </line_>
      ))}
    </group>
  );
};

/* ============================================================
   OUTER RING orbiting the globe
   ============================================================ */
const OrbitRing = () => {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 3;
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.15;
    }
  });
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.8, 0.008, 8, 100]} />
      <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} />
    </mesh>
  );
};

/* ============================================================
   PARTICLE FIELD in the background
   ============================================================ */
const ParticleField = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 500;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#334155" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
};

/* ============================================================
   HUD OVERLAY (stats, logs, threat feed)
   ============================================================ */
const HUD: React.FC = () => {
  const [threats, setThreats] = useState(4812);
  const [logs, setLogs] = useState<string[]>([
    '[!] DDoS attack from Node-7X targeting DC-EAST',
    '[*] Firewall mitigating 1.2M pkt/s on Sector-4',
    '[!] Unauthorized root access on Mainframe-Α',
    '[+] VPN Tunnel re-established. All clear.',
    '[!] Ransomware signature detected: CVE-2026-1337',
  ]);

  useEffect(() => {
    const logMessages = [
      '[!] Brute-force SSH attempt from 185.220.101.x',
      '[*] IDS alert: port scan detected on subnet /24',
      '[+] Threat neutralized: Trojan.GenericKD.48',
      '[!] C2 beacon detected: callback to 94.140.x.x',
      '[*] SSL certificate mismatch on node BRAVO-7',
      '[+] Patch applied: kernel 5.15.0-sec-update',
      '[!] SQL injection attempt on /api/auth endpoint',
      '[*] Rate limiting activated for 203.0.113.x',
      '[+] Honeypot triggered: attacker fingerprinted',
      '[!] Zero-day exploit attempt: CVE-2026-4488',
      '[*] Geo-fence breach: access from restricted zone',
      '[+] Backup completed: 2.4TB encrypted snapshot',
    ];

    const interval = setInterval(() => {
      setThreats(prev => prev + Math.floor(Math.random() * 5) - 1);
      setLogs(prev => {
        const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
        return [msg, ...prev.slice(0, 5)];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="threatmap-overlay">
      <div>
        <div className="threatmap-title">◆ GLOBAL THREAT INTELLIGENCE</div>
        <div className="threatmap-stats">
          <div className="stat-box">
            <span className="stat-label">ACTIVE THREATS</span>
            <span className="stat-value text-red">{threats.toLocaleString()}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">MONITORED NODES</span>
            <span className="stat-value text-cyan">16,208</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">DEFENSE RATING</span>
            <span className="stat-value text-green">92.1%</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">UPTIME</span>
            <span className="stat-value text-cyan">99.97%</span>
          </div>
        </div>
      </div>
      <div className="threatmap-log" style={{ maxHeight: 140, overflowY: 'auto' }}>
        {logs.map((log, i) => (
          <div key={i} className="log-entry" style={{ opacity: 1 - i * 0.12 }}>
            <span className={log.startsWith('[!]') ? 'text-red' : log.startsWith('[+]') ? 'text-green' : 'text-cyan'}>{log.slice(0, 3)}</span>
            {log.slice(3)}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export const ThreatMapApp: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityNode | null>(null);

  return (
    <div className="threatmap-app" style={{ position: 'relative' }}>
      <HUD />

      {selectedCity && (
        <div style={{ position: 'absolute', right: 20, top: 120, width: 280, background: 'rgba(15,23,42,0.9)', border: `1px solid ${selectedCity.threat ? '#ef4444' : '#06b6d4'}`, padding: 16, zIndex: 10, animation: 'fadeIn 0.3s', borderRadius: 8,  }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 16, fontWeight: 'bold', color: selectedCity.threat ? '#ef4444' : '#06b6d4', letterSpacing: 1 }}>{selectedCity.name.toUpperCase()}</span>
            <button onClick={() => setSelectedCity(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 16 }}>×</button>
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 4 }}>
              <span>LAT / LNG:</span> <span style={{ color: '#e2e8f0' }}>{selectedCity.lat.toFixed(2)}°, {selectedCity.lng.toFixed(2)}°</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 4 }}>
              <span>STATUS:</span> <span style={{ color: selectedCity.threat ? '#ef4444' : '#10b981', fontWeight: 'bold' }}>{selectedCity.threat ? 'ACTIVE THREAT' : 'SECURE'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 4 }}>
              <span>DEFENSE LVL:</span> <span style={{ color: '#06b6d4' }}>{selectedCity.threat ? 'CRITICAL' : 'OPTIMAL'}</span>
            </div>
            {selectedCity.threat && (
              <button style={{ marginTop: 8, padding: '8px', background: 'rgba(239,68,68,0.2)', border: '1px solid #ef4444', color: '#ef4444', fontWeight: 'bold', cursor: 'pointer', borderRadius: 4 }}>
                DEPLOY COUNTERMEASURES
              </button>
            )}
          </div>
        </div>
      )}

      <div className="threatmap-canvas-container">
        <Canvas camera={{ position: [0, 1, 5], fov: 50 }} style={{ background: 'transparent' }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={0.5} />

          <WireframeGlobe />
          <CityNodes onCityClick={(city) => setSelectedCity(city)} />
          <AttackArcs />
          <OrbitRing />
          <ParticleField />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={10}
            autoRotate={false}
          />
        </Canvas>
      </div>
    </div>
  );
};
