/**
 * Disjoint Set (Union-Find) with Path Compression and Union by Rank.
 */
class DisjointSet {
    #parent;
    #rank;

    constructor(n) {
        this.#parent = Array.from({ length: n }, (_, i) => i);
        this.#rank = new Array(n).fill(0);
    }

    find(i) {
        if (this.#parent[i] === i) return i;
        this.#parent[i] = this.find(this.#parent[i]);
        return this.#parent[i];
    }

    union(i, j) {
        let rootI = this.find(i);
        let rootJ = this.find(j);

        if (rootI !== rootJ) {
        if (this.#rank[rootI] < this.#rank[rootJ]) {
            this.#parent[rootI] = rootJ;
        } else if (this.#rank[rootI] > this.#rank[rootJ]) {
            this.#parent[rootJ] = rootI;
        } else {
            this.#parent[rootI] = rootJ;
            this.#rank[rootJ]++;
        }
        return true;
        }
        return false;
    }
}

export class OfficeNetworkOptimizer {
    
#edges = [];
#nodes = new Set();

    addConnection(u, v, weight) {
        if (typeof weight !== 'number' || weight < 0) {
        throw new Error(`Invalid cost for ${u}-${v}: Costs must be non-negative numbers.`);
        }
        if (u === v) throw new Error(`Self-loop detected: ${u} cannot connect to itself.`);
        
        this.#edges.push({ u, v, weight });
        this.#nodes.add(u);
        this.#nodes.add(v);
    }

    computeMST() {
        const nodeCount = this.#nodes.size;
        if (nodeCount === 0) return { connections: [], totalCost: 0, isFullyConnected: true };

        // Sort edges by weight
        const sortedEdges = [...this.#edges].sort((a, b) => a.weight - b.weight);
        
        const nodeList = Array.from(this.#nodes);
        const nodeToIndex = new Map(nodeList.map((node, index) => [node, index]));
        const ds = new DisjointSet(nodeCount);
        
        const mstEdges = [];
        let totalCost = 0;

        // Kruskal's Core Logic
        for (const edge of sortedEdges) {
        const uIdx = nodeToIndex.get(edge.u);
        const vIdx = nodeToIndex.get(edge.v);

        if (ds.union(uIdx, vIdx)) {
            mstEdges.push(edge);
            totalCost += edge.weight;
        }
        }

        // Connectivity Validator (V-1 edges check)
        const isFullyConnected = mstEdges.length === nodeCount - 1;

        return {
        connections: mstEdges,
        totalCost,
        isFullyConnected,
        nodeCount,
        edgeCount: mstEdges.length
        };
    }
}