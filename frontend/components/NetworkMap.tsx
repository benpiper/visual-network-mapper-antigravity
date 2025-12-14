"use client";

import React, { useCallback, useEffect, useState, useMemo } from "react";
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    ConnectionLineType,
    useNodesState,
    useEdgesState,
    Position,
} from "reactflow";
import dagre from "dagre";
import axios from "axios";
import "reactflow/dist/style.css";
import DeviceNode from "./DeviceNode"; // Import the custom node

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 250; // Increased width for the custom node
const nodeHeight = 100; // Increased height

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = "LR") => {
    const isHorizontal = direction === "LR";
    dagreGraph.setGraph({ rankdir: direction });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    nodes.forEach((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        node.targetPosition = isHorizontal ? Position.Left : Position.Top;
        node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

        // We are shifting the dagre node position (anchor=center center) to the top left
        // so it matches the React Flow node anchor point (top left).
        node.position = {
            x: nodeWithPosition.x - nodeWidth / 2,
            y: nodeWithPosition.y - nodeHeight / 2,
        };

        return node;
    });

    return { nodes, edges };
};

const NetworkMap = () => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const devicesRes = await axios.get("http://localhost:8000/devices/");
                const connectionsRes = await axios.get("http://localhost:8000/connections/");

                const devices = devicesRes.data;
                const connections = connectionsRes.data;

                const initialNodes: Node[] = devices.map((device: any) => ({
                    id: device.id.toString(),
                    type: "device", // Use the custom node type
                    data: {
                        label: device.hostname,
                        role: device.role,
                        ip_address: device.ip_address,
                        status: device.status
                    },
                    position: { x: 0, y: 0 }, // Position will be set by dagre
                    // Style is now handled by the custom node component
                }));

                const initialEdges: Edge[] = connections.map((conn: any) => {
                    const is10Gbps = conn.bandwidth === "10Gbps";
                    return {
                        id: conn.id.toString(),
                        source: conn.source_id.toString(),
                        target: conn.target_id.toString(),
                        label: conn.bandwidth,
                        type: "smoothstep",
                        style: {
                            stroke: is10Gbps ? "#10b981" : "#b1b1b7",
                            strokeWidth: is10Gbps ? 3 : 1,
                        },
                        animated: true,
                    };
                });

                const layouted = getLayoutedElements(initialNodes, initialEdges);
                setNodes(layouted.nodes);
                setEdges(layouted.edges);

            } catch (error) {
                console.error("Error fetching network data:", error);
            }
        };

        fetchData();
    }, [setNodes, setEdges]);

    const nodeTypes = useMemo(() => ({ device: DeviceNode }), []);

    return (
        <div style={{ height: "100vh", width: "100%" }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                connectionLineType={ConnectionLineType.SmoothStep}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background />
                <Controls />
            </ReactFlow>
        </div>
    );
};

export default NetworkMap;
