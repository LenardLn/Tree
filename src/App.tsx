import "./App.css";
import type { NodeProps } from "./Node";
import Tree from "react-d3-tree";
import Node from "./Node";

function App() {
  const nodeSizes = {
    x: 600,
    y: 300,
  };

  const items: NodeProps = {
    name: "Root",
    children: [
      {
        name: "Child 1",
      },
      {
        name: "Child 2",
        children: [
          {
            name: "Grandchild",
          },
        ],
      },
    ],
  };

  return (
    <>
      <div style={{ width: "1200px", height: "600px", background: "red" }}>
        <Tree
          nodeSize={nodeSizes}
          zoomable={true}
          data={items}
          orientation="horizontal"
          hasInteractiveNodes
          renderCustomNodeElement={(rd3tProps) => {
            return <Node node={rd3tProps.nodeDatum} />;
          }}
        />
      </div>
    </>
  );
}

export default App;
