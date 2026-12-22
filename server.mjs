// Serves index.html and a small MCP server at /api/mcp exposing one tool,
// search_projects, so the AI Connect chat can answer from real portfolio data
// instead of guessing. Stateless Streamable HTTP, one server per request.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { PROJECT_TOOLS, SEARCH_PROJECTS, searchProjects } from './projects.mjs';

const PORT = process.env.PORT ?? 7108;

function portfolioServer() {
  const server = new Server(
    { name: 'arlan-portfolio', version: '0.1.0' },
    { capabilities: { tools: {} } },
  );
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: PROJECT_TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name !== SEARCH_PROJECTS) {
      return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
    }
    const { projects } = searchProjects(params.arguments ?? {});
    return { content: [{ type: 'text', text: JSON.stringify(projects) }] };
  });
  return server;
}

async function handleMcp(request, response) {
  const server = portfolioServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handlePage(response);
  handled.catch((error) => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
}).listen(PORT, () => console.log(`Portfolio assistant on http://localhost:${PORT}`));
