import express from "express";

const router = express.Router();

let leads = [];

router.get("/", (req, res) => {
  res.json(leads);
});

router.post("/", (req, res) => {
  const lead = {
    id: Date.now().toString(),
    ...req.body,
  };

  leads.push(lead);

  res.status(201).json(lead);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  leads = leads.filter((lead) => lead.id !== id);

  res.json({ message: "Lead deleted successfully" });
});

export default router;