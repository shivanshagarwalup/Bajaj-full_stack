function processGraph(data) {
    let invalidEntries = [];
    let duplicateEdges = [];
    let seenEdges = new Set();
    let validEdges = [];
    let childParent = {};

    for (let i = 0; i < data.length; i++) {
        let entry = data[i].trim();
        let match = entry.match(/^([A-Z])->([A-Z])$/);

        if (!match) {
            invalidEntries.push(entry);
            continue;
        }

        let x = match[1];
        let y = match[2];

        if (x === y) {
            invalidEntries.push(entry);
            continue;
        }

        let edge = x + "->" + y;

        if (seenEdges.has(edge)) {
            if (!duplicateEdges.includes(edge)) {
                duplicateEdges.push(edge);
            }
            continue;
        }

        if (childParent[y] !== undefined) {
            continue;
        }

        seenEdges.add(edge);
        childParent[y] = x;
        validEdges.push({ from: x, to: y });
    }

    let adj = {};
    let allNodes = new Set();

    for (let e of validEdges) {
        if (!adj[e.from]) adj[e.from] = [];
        adj[e.from].push(e.to);
        allNodes.add(e.from);
        allNodes.add(e.to);
    }

    let undirected = {};
    for (let n of allNodes) undirected[n] = [];
    for (let e of validEdges) {
        undirected[e.from].push(e.to);
        undirected[e.to].push(e.from);
    }

    let visited = new Set();
    let groups = [];

    for (let node of allNodes) {
        if (visited.has(node)) continue;
        let group = [];
        let queue = [node];
        visited.add(node);
        while (queue.length > 0) {
            let curr = queue.shift();
            group.push(curr);
            for (let nb of undirected[curr]) {
                if (!visited.has(nb)) {
                    visited.add(nb);
                    queue.push(nb);
                }
            }
        }
        groups.push(group);
    }

    let hierarchies = [];
    let totalTrees = 0;
    let totalCycles = 0;
    let bestDepth = -1;
    let bestRoot = "";

    for (let group of groups) {
        let roots = group.filter(n => childParent[n] === undefined);
        let root;

        if (roots.length > 0) {
            roots.sort();
            root = roots[0];
        } else {
            let sorted = [...group].sort();
            root = sorted[0];
        }

        if (hasCycle(root, adj)) {
            totalCycles++;
            hierarchies.push({ root: root, tree: {}, has_cycle: true });
        } else {
            totalTrees++;
            let tree = makeTree(root, adj);
            let depth = getDepth(tree);
            hierarchies.push({ root: root, tree: tree, has_cycle: false, depth: depth });

            if (depth > bestDepth || (depth === bestDepth && root < bestRoot)) {
                bestDepth = depth;
                bestRoot = root;
            }
        }
    }

    return {
        hierarchies,
        invalid_entries: invalidEntries,
        duplicate_edges: duplicateEdges,
        summary: {
            total_trees: totalTrees,
            total_cycles: totalCycles,
            largest_tree_root: bestRoot
        }
    };
}

function hasCycle(node, adj) {
    let visited = new Set();
    let stack = new Set();

    function dfs(u) {
        visited.add(u);
        stack.add(u);
        let children = adj[u] || [];
        for (let v of children) {
            if (!visited.has(v)) {
                if (dfs(v)) return true;
            } else if (stack.has(v)) {
                return true;
            }
        }
        stack.delete(u);
        return false;
    }

    return dfs(node);
}

function makeTree(root, adj) {
    let obj = {};
    let children = (adj[root] || []).slice().sort();
    for (let c of children) {
        obj[c] = makeTree(c, adj);
    }
    return obj;
}

function getDepth(tree) {
    let keys = Object.keys(tree);
    if (keys.length === 0) return 1;
    let max = 0;
    for (let k of keys) {
        let d = getDepth(tree[k]);
        if (d > max) max = d;
    }
    return 1 + max;
}

module.exports = { processGraph };
