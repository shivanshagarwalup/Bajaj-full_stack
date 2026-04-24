const axios = require('axios');

const API_URL = 'http://localhost:5000/bfhl';

const examples = [
    {
        name: "Example 1 (Duplicates & Tree)",
        data: ["A->B", "A->B", "A->B", "B->C"]
    },
    {
        name: "Example 2 (Cycle)",
        data: ["X->Y", "Y->Z", "Z->X"]
    },
    {
        name: "Example 3 (Multi-Parent)",
        data: ["A->D", "B->D", "D->E"]
    },
    {
        name: "Example 4 (Official Sample)",
        data: [
            "A->B", "A->C", "B->D", "C->E", "E->F",
            "X->Y", "Y->Z", "Z->X",
            "P->Q", "Q->R",
            "G->H", "G->H", "G->I",
            "hello", "1->2", "A->"
        ]
    }
];

async function runTests() {
    for (const ex of examples) {
        console.log(`\n--- Running: ${ex.name} ---`);
        try {
            const res = await axios.post(API_URL, { data: ex.data });
            console.log(JSON.stringify(res.data, null, 2));
        } catch (err) {
            console.error(`Error in ${ex.name}:`, err.response ? err.response.data : err.message);
        }
    }
}

runTests();
