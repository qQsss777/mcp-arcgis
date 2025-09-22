import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { late, z } from "zod";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { ApiKeyManager } from "@esri/arcgis-rest-request";
import {
  getCoordinatesFromAddress,
  getCoordinatesFromCity,
} from "./tools/geocodeTool.js";
import { getCategories, getPlacesFromCoordinates } from "./tools/poiTool.js";
/**
 * Get current file directory for ES modules
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Load environment variables from .env file
 */
dotenv.config({ path: path.join(__dirname, "../.env") });

const authentication = ApiKeyManager.fromKey(process.env.API_KEY);

const server = new McpServer({
  name: "mcp-arcgis",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

server.tool(
  "geocode-from-city",
  "Get longitude and latitude from a city name",
  {
    cityName: z.string().describe("City name"),
  },
  async ({ cityName }) => {
    const result = await getCoordinatesFromCity(authentication, cityName);
    if (!result) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to get coordinates",
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result),
          },
        ],
      };
    }
  }
);

server.tool(
  "geocode-from-address",
  "Get longitude and latitude from an address",
  {
    cityName: z.string().describe("City name"),
    address: z.string().describe("Address"),
  },
  async ({ cityName, address }) => {
    const result = await getCoordinatesFromAddress(
      authentication,
      address,
      cityName
    );
    if (!result) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to get coordinates",
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result),
          },
        ],
      };
    }
  }
);

server.tool("get-category-id", "Get the id of the category", async () => {
  const result = await getCategories(authentication);
  if (!result) {
    return {
      content: [
        {
          type: "text",
          text: "Failed to get category ID",
        },
      ],
    };
  } else {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result),
        },
      ],
    };
  }
});

server.tool(
  "get-place-from-point",
  "Get places near latide and longitude. Use an category id from get-category-id tool",
  {
    latitude: z.number().describe("Latitude"),
    longitude: z.number().describe("Longitude"),
    radius: z.number().describe("Search radius in meters"),
    categoryId: z.string().describe("Id of the category"),
  },
  async ({ latitude, longitude, radius, categoryId }) => {
    const result = await getPlacesFromCoordinates(
      authentication,
      latitude,
      longitude,
      radius,
      categoryId
    );
    if (!result) {
      return {
        content: [
          {
            type: "text",
            text: "Failed to get places",
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result),
          },
        ],
      };
    }
  }
);
/**
 * Initialize STDIO transport and start MCP server
 */
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("Serveur MCP démarré et en écoute...");
