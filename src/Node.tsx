import type { RawNodeDatum } from "react-d3-tree";

export interface NodeProps extends RawNodeDatum {
  name: string;
}

interface NodeElementProp {
  node: NodeProps;
}

const Node = ({ node }: NodeElementProp) => {
  return (
    <g>
      <foreignObject width={150} height={100} x={-75} y={-50}>
        <div
          style={{
            border: "1px solid black",
            borderRadius: "8px",
            padding: "4px",
            background: "white",
          }}
        >
          <h2>{node.name}</h2>
        </div>
      </foreignObject>
    </g>
  );
};

export default Node;
