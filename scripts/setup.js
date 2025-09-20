#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Cursor Agents with MCPs...\n');

// Create configs directory if it doesn't exist
const configsDir = path.join(__dirname, '..', 'configs');
if (!fs.existsSync(configsDir)) {
  fs.mkdirSync(configsDir, { recursive: true });
  console.log('✅ Created configs directory');
}

// Check if mcp.json exists, if not copy from example
const mcpConfigPath = path.join(configsDir, 'mcp.json');
const mcpExamplePath = path.join(configsDir, 'mcp.example.json');

if (!fs.existsSync(mcpConfigPath)) {
  if (fs.existsSync(mcpExamplePath)) {
    fs.copyFileSync(mcpExamplePath, mcpConfigPath);
    console.log('✅ Created mcp.json from example');
    console.log('⚠️  Please update configs/mcp.json with your actual configuration');
  } else {
    console.log('❌ mcp.example.json not found');
  }
} else {
  console.log('✅ mcp.json already exists');
}

// Create docs directory
const docsDir = path.join(__dirname, '..', 'docs');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
  console.log('✅ Created docs directory');
}

// Create examples directory
const examplesDir = path.join(__dirname, '..', 'examples');
if (!fs.existsSync(examplesDir)) {
  fs.mkdirSync(examplesDir, { recursive: true });
  console.log('✅ Created examples directory');
}

console.log('\n🎉 Setup complete!');
console.log('\nNext steps:');
console.log('1. Update configs/mcp.json with your MCP configurations');
console.log('2. Choose an agent configuration from the agents/ directory');
console.log('3. Copy the agent configuration to your Cursor settings');
console.log('4. Start using your enhanced Cursor agent!');
