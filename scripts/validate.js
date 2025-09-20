#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating Cursor Agents configuration...\n');

let hasErrors = false;

// Validate package.json
const packageJsonPath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(packageJsonPath)) {
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    console.log('✅ package.json is valid');
  } catch (error) {
    console.log('❌ package.json is invalid:', error.message);
    hasErrors = true;
  }
} else {
  console.log('❌ package.json not found');
  hasErrors = true;
}

// Validate agent configurations
const agentsDir = path.join(__dirname, '..', 'agents');
if (fs.existsSync(agentsDir)) {
  const agentDirs = fs.readdirSync(agentsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const agentDir of agentDirs) {
    const agentConfigPath = path.join(agentsDir, agentDir, 'agent.json');
    if (fs.existsSync(agentConfigPath)) {
      try {
        const agentConfig = JSON.parse(fs.readFileSync(agentConfigPath, 'utf8'));
        if (agentConfig.name && agentConfig.description && agentConfig.mcpServers) {
          console.log(`✅ Agent ${agentDir} configuration is valid`);
        } else {
          console.log(`❌ Agent ${agentDir} configuration is missing required fields`);
          hasErrors = true;
        }
      } catch (error) {
        console.log(`❌ Agent ${agentDir} configuration is invalid:`, error.message);
        hasErrors = true;
      }
    } else {
      console.log(`❌ Agent ${agentDir} missing agent.json`);
      hasErrors = true;
    }
  }
} else {
  console.log('❌ agents directory not found');
  hasErrors = true;
}

// Validate MCP configuration
const mcpConfigPath = path.join(__dirname, '..', 'configs', 'mcp.json');
if (fs.existsSync(mcpConfigPath)) {
  try {
    const mcpConfig = JSON.parse(fs.readFileSync(mcpConfigPath, 'utf8'));
    if (mcpConfig.mcpServers) {
      console.log('✅ MCP configuration is valid');
    } else {
      console.log('❌ MCP configuration is missing mcpServers');
      hasErrors = true;
    }
  } catch (error) {
    console.log('❌ MCP configuration is invalid:', error.message);
    hasErrors = true;
  }
} else {
  console.log('⚠️  MCP configuration not found (this is expected if not set up yet)');
}

if (hasErrors) {
  console.log('\n❌ Validation failed with errors');
  process.exit(1);
} else {
  console.log('\n✅ All validations passed!');
}
