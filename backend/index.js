const express = require('express');
const cors = require('cors');
const { processGraph } = require('./utils/graphProcessor');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const USER_DETAILS = {
    user_id: "Shivanshagarwal_07082005",
    email_id: "sa3332@srmist.edu.in",
    college_roll_number: "RA2311003030281"
};

app.get('/', (req, res) => {
    res.json({ message: "BFHL API is running. Use POST /bfhl to submit data." });
});

app.get('/bfhl', (req, res) => {
    res.json({ operation_code: 1 });
});

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ error: "Invalid input. Expected 'data' array." });
        }

        const result = processGraph(data);

        res.json({
            ...USER_DETAILS,
            hierarchies: result.hierarchies,
            invalid_entries: result.invalid_entries,
            duplicate_edges: result.duplicate_edges,
            summary: result.summary
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
