import { OfficeNetworkOptimizer } from './MSTManager.js';

const optimizer = new OfficeNetworkOptimizer();

try {
    // Case: Balanced Network
    optimizer.addConnection("Server", "Dev-A", 5);
    optimizer.addConnection("Dev-A", "Dev-B", 3);
    optimizer.addConnection("Server", "Marketing", 10);
    optimizer.addConnection("Marketing", "Sales", 2);
    optimizer.addConnection("Dev-B", "Sales", 8);
    optimizer.addConnection("HR", "Server", 7);

    const result = optimizer.computeMST();

    console.log("--- Office Network Report ---");
    if (!result.isFullyConnected) {
        console.warn("ALERT: The network is DISCONNECTED.");
        console.log(`Expected ${result.nodeCount - 1} edges, but only found ${result.edgeCount}.`);
    } else {
        console.log("Network is fully connected with minimum cost.");
    }

    console.log("\nSelected Cable Routes:");
    result.connections.forEach(c => console.log(` - ${c.u} to ${c.v} (${c.weight})`));
    console.log(`\n Total minimum cost: ${result.totalCost}`);

} catch (err) {
    console.error("Critical Error:", err.message);
}