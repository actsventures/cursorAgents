# Setup Guide

This guide will help you set up Cursor agents with MCP integrations.

## Prerequisites

- Node.js (v16 or higher)
- Cursor IDE
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/actsventures/cursorAgents.git
   cd cursorAgents
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the setup script**
   ```bash
   npm run setup
   ```

## Configuration

### 1. MCP Configuration

Copy the example configuration and update it with your settings:

```bash
cp configs/mcp.example.json configs/mcp.json
```

Edit `configs/mcp.json` with your actual API keys and configuration:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-filesystem", "/path/to/your/project"],
      "env": {}
    },
    "web-search": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-web-search"],
      "env": {
        "SEARCH_API_KEY": "your-actual-api-key"
      }
    }
  }
}
```

### 2. Agent Configuration

Choose an agent from the `agents/` directory:

- **Web Developer**: For web development tasks
- **Data Scientist**: For data analysis and ML tasks
- **General Purpose**: For versatile assistance

### 3. Cursor Integration

1. Open Cursor IDE
2. Go to Settings → Extensions → Cursor Agents
3. Import your chosen agent configuration
4. Configure MCP servers using your `mcp.json` file

## Usage

Once configured, you can:

1. **Start a conversation** with your agent
2. **Use MCP tools** through natural language
3. **Access enhanced capabilities** like file operations, web search, and code analysis

## Troubleshooting

### Common Issues

1. **MCP servers not starting**
   - Check that all required packages are installed
   - Verify API keys in `mcp.json`
   - Check file paths are correct

2. **Agent not responding**
   - Ensure agent configuration is properly imported
   - Check Cursor agent settings
   - Verify MCP server status

3. **Permission errors**
   - Check file system permissions
   - Ensure MCP servers have access to required directories

### Getting Help

- Check the [examples](examples/) directory for usage examples
- Review agent configurations in the [agents](agents/) directory
- Open an issue on GitHub for support

## Advanced Configuration

### Custom Agents

Create your own agent by:

1. Creating a new directory in `agents/`
2. Adding an `agent.json` file with your configuration
3. Specifying which MCP servers to use
4. Defining custom capabilities and examples

### Custom MCPs

Add custom MCP servers by:

1. Installing the MCP server package
2. Adding configuration to `mcp.json`
3. Updating agent configurations to use the new MCP
4. Testing the integration

## Best Practices

1. **Security**: Never commit API keys to version control
2. **Organization**: Keep agent configurations focused and specific
3. **Documentation**: Document custom configurations
4. **Testing**: Validate configurations before deployment
5. **Updates**: Keep MCP packages updated for latest features
