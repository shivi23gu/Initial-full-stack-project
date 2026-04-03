import { RequestHandler } from "express";
import { Charity, CharitiesResponse } from "@shared/api";

/**
 * Mock charities data
 */
const mockCharities: Charity[] = [
  {
    id: "charity-001",
    name: "Clean Water Initiative",
    description: "Bringing clean water to communities in need across Africa and Asia.",
    logoUrl: "💧",
    websiteUrl: "https://cleanwater.org",
    registrationNumber: "CHR-001",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "charity-002",
    name: "Global Education Fund",
    description: "Providing educational resources and scholarships to underprivileged youth.",
    logoUrl: "📚",
    websiteUrl: "https://globaledu.org",
    registrationNumber: "CHR-002",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "charity-003",
    name: "Ocean Conservation League",
    description: "Protecting marine ecosystems and reducing plastic pollution in our oceans.",
    logoUrl: "🌊",
    websiteUrl: "https://oceancare.org",
    registrationNumber: "CHR-003",
    featured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "charity-004",
    name: "Wildlife Protection Network",
    description: "Supporting endangered species conservation and habitat restoration.",
    logoUrl: "🦁",
    websiteUrl: "https://wildlifecare.org",
    registrationNumber: "CHR-004",
    featured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "charity-005",
    name: "Healthcare for All",
    description: "Building healthcare infrastructure in underserved regions worldwide.",
    logoUrl: "🏥",
    websiteUrl: "https://healthcareforall.org",
    registrationNumber: "CHR-005",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const handleGetCharities: RequestHandler<unknown, CharitiesResponse> = (req, res) => {
  const featured = req.query.featured === "true";

  const charities = featured ? mockCharities.filter((c) => c.featured) : mockCharities;

  res.json({ charities });
};

export const handleGetCharity: RequestHandler<{ id: string }, Charity> = (req, res) => {
  const { id } = req.params;
  const charity = mockCharities.find((c) => c.id === id);

  if (!charity) {
    return res.status(404).json({
      error: "Charity not found",
    } as any);
  }

  res.json(charity);
};

export const handleCreateCharity: RequestHandler<unknown, Charity, Omit<Charity, "id" | "createdAt" | "updatedAt">> = (
  req,
  res
) => {
  const { name, description, logoUrl, websiteUrl, registrationNumber, featured } = req.body;

  if (!name || !description) {
    return res.status(400).json({
      error: "Missing required fields (name, description)",
    } as any);
  }

  const newCharity: Charity = {
    id: `charity-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name,
    description,
    logoUrl,
    websiteUrl,
    registrationNumber,
    featured: featured || false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockCharities.push(newCharity);

  res.status(201).json(newCharity);
};
