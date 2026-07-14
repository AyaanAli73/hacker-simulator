import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Search, Database, Server, ServerCrash, Share2, Activity } from 'lucide-react';

const NODE_COUNT = 30;
const RADIUS = 8;

interface NodeData {
  id: number;
  position: THREE.Vector3;
  type: 'server' | 'database' | 'router';
  status: 'active' | 'warning' | 'offline';
  name: string;
}

const generateNetwork = () => {
  const nodes: NodeData[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const phi = Math.acos(-1 + (2 * i) / NODE_COUNT);
    const theta = Math.sqrt(NODE_COUNT * Math.PI) * phi;
    
    const x = RADIUS * Math.cos(theta) * Math.sin(phi);
    const y = RADIUS * Math.sin(theta) * Math.sin(phi);
    const z = RADIUS * Math.cos(phi);
    
    const rand = Math.random();
    let type: NodeData['type'] = 'router';
    if (rand > 0.8) type = 'database';
    else if (rand > 0.4) type = 'server';

    const statusRand = Math.random();
    let status: NodeData['status'] = 'active';
    if (statusRand > 0.9) status = 'offline';
    else if (statusRand > 0.75) status = 'warning';

    nodes.push({
      id: i,
      position: new THREE.Vector3(x, y, z),
      type,
      status,
      name: `${type.toUpperCase()}_${i.toString().padStart(3, '0')}`
    });
  }

  // Create connections (lines)
  const connections: [THREE.Vector3, THREE.Vector3][] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    // connect to 2-3 random nearest nodes
    for (let j = i + 1; j < NODE_COUNT; j++) {
      if (nodes[i].position.distanceTo(nodes[j].position) < RADIUS * 0.8) {
        if (Math.random() > 0.3) {
          connections.push([nodes[i].position, nodes[j].position]);
        }
      }
    }
  }

  return { nodes, connections };
};

const NetworkGraph = ({ selectedNode, setSelectedNode }: { selectedNode: number | null, setSelectedNode: (id: number | null) => void }) => {
  const { nodes, connections } = useMemo(() => generateNetwork(), []);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {connections.map((c, i) => (
        <Line 
          key={i} 
          points={[c[0], c[1]]} 
          color="#06b6d4" 
          lineWidth={0.5} 
          transparent 
          opacity={0.15} 
        />
      ))}
      
      {nodes.map(node => {
        const isSelected = selectedNode === node.id;
        let color = '#06b6d4'; // default active (cyan)
        if (node.status === 'warning') color = '#f59e0b';
        if (node.status === 'offline') color = '#ef4444';
        if (isSelected) color = '#10b981'; // Green when selected

        return (
          <group key={node.id} position={node.position}>
            <mesh 
              onClick={(e) => { e.stopPropagation(); setSelectedNode(node.id); }}
              onPointerOver={() => document.body.style.cursor = 'pointer'}
              onPointerOut={() => document.body.style.cursor = 'default'}
            >
              <sphereGeometry args={[isSelected ? 0.4 : 0.25, 16, 16]} />
              <meshBasicMaterial color={color} />
            </mesh>
            
            {/* Pulsing ring for selected or warning nodes */}
            {(isSelected || node.status === 'warning') && (
              <mesh>
                <ringGeometry args={[0.5, 0.6, 32]} />
                <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.6} />
              </mesh>
            )}

            {isSelected && (
              <Html distanceFactor={15} center>
                <div style={{
                  background: 'rgba(15,23,42,0.85)', border: `1px solid ${color}`,
                  padding: '6px 12px', borderRadius: '4px', color: '#fff',
                  fontFamily: 'monospace', fontSize: '12px', pointerEvents: 'none',
                  boxShadow: `0 0 15px ${color}40`, whiteSpace: 'nowrap'
                }}>
                  <div style={{ color, fontWeight: 'bold' }}>{node.name}</div>
                  <div style={{ fontSize: '10px', opacity: 0.8 }}>STATUS: {node.status.toUpperCase()}</div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
};

export const NodeVisualizerApp: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (selectedNode !== null) {
      setLogs(prev => [...prev, `[SYS] Interrogating node ID ${selectedNode}...`].slice(-8));
      setTimeout(() => {
        setLogs(prev => [...prev, `[SYS] Connection established. Fetching telemetry...`].slice(-8));
      }, 500);
    }
  }, [selectedNode]);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: 'transparent', color: '#fff', fontFamily: 'var(--font-mono)' }}>
      {/* Toolbar */}
      <div style={{ padding: '12px 16px', background: 'rgba(15,23,42,0.8)', borderBottom: '1px solid rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Share2 size={18} color="#06b6d4" />
          <span style={{ fontWeight: 'bold', letterSpacing: '1px', color: '#06b6d4' }}>NET_TOPOLOGY_VISUALIZER</span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', background: 'rgba(6,182,212,0.1)', padding: '4px 8px', borderRadius: '4px' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#06b6d4' }} /> ACTIVE
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', background: 'rgba(245,158,11,0.1)', padding: '4px 8px', borderRadius: '4px' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} /> WARNING
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', background: 'rgba(239,68,68,0.1)', padding: '4px 8px', borderRadius: '4px' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} /> OFFLINE
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', position: 'relative' }}>
        {/* Main 3D Canvas */}
        <div style={{ flex: 1, position: 'relative' }}>
          <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
            <color attach="background" args={['#020617']} />
            <ambientLight intensity={1} />
            <NetworkGraph selectedNode={selectedNode} setSelectedNode={setSelectedNode} />
            <OrbitControls enablePan={true} enableZoom={true} />
          </Canvas>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }} />
        </div>

        {/* Sidebar Data Panel */}
        <div style={{ width: '280px', background: 'rgba(15,23,42,0.8)', borderLeft: '1px solid rgba(6,182,212,0.2)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '10px', color: '#94a3b8', letterSpacing: '1px', marginBottom: '8px' }}>NODE INSPECTOR</div>
            {selectedNode === null ? (
              <div style={{ fontSize: '12px', color: '#475569', fontStyle: 'italic' }}>Select a node to view telemetry.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(16,185,129,0.3)' }}>
                  <div style={{ color: '#10b981', fontWeight: 'bold', fontSize: '14px', marginBottom: '4px' }}>NODE_{selectedNode.toString().padStart(3, '0')}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>IP: 192.168.10.{selectedNode + 20}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>MAC: 00:1B:44:11:3A:B{selectedNode % 10}</div>
                </div>
                
                <div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', marginBottom: '4px' }}>CPU USAGE</div>
                  <div style={{ width: '100%', height: '4px', background: '#334155', borderRadius: '2px' }}>
                    <div style={{ width: `${Math.floor(Math.random()*60 + 20)}%`, height: '100%', background: '#06b6d4', borderRadius: '2px' }} />
                  </div>
                </div>
                
                <div>
                  <div style={{ fontSize: '10px', color: '#94a3b8', marginBottom: '4px' }}>MEMORY</div>
                  <div style={{ width: '100%', height: '4px', background: '#334155', borderRadius: '2px' }}>
                    <div style={{ width: `${Math.floor(Math.random()*40 + 40)}%`, height: '100%', background: '#10b981', borderRadius: '2px' }} />
                  </div>
                </div>

                <button style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid #10b981', color: '#10b981', padding: '8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', marginTop: '8px' }}>
                  INITIATE DEEP SCAN
                </button>
              </div>
            )}
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '10px', color: '#94a3b8', letterSpacing: '1px', marginBottom: '8px' }}>OPERATION LOG</div>
            <div style={{ flex: 1, background: 'rgba(0,0,0,0.4)', borderRadius: '6px', padding: '8px', border: '1px solid rgba(6,182,212,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {logs.length === 0 && <span style={{ color: '#475569', fontSize: '11px' }}>Waiting for actions...</span>}
              {logs.map((log, i) => (
                <div key={i} style={{ fontSize: '10px', color: '#64748b' }}>{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
