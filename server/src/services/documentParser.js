import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '../../data');

// ─── Conversations ────────────────────────────────────────────

export function getAllConversations() {
  const dir = join(DATA_DIR, 'conversations');
  const files = readdirSync(dir).filter(f => f.endsWith('.json'));
  return files.map(f => {
    const raw = JSON.parse(readFileSync(join(dir, f), 'utf-8'));
    // Return summary fields only for inbox listing
    return {
      id: raw.id,
      channel: raw.channel,
      queue: raw.queue,
      subject: raw.subject,
      state: raw.state,
      priority: raw.priority,
      sentiment: raw.sentiment,
      slaStatus: raw.slaStatus,
      slaElapsed: raw.slaElapsed,
      slaTarget: raw.slaTarget,
      customerId: raw.customerId,
      agentId: raw.agentId,
      specialistId: raw.specialistId || null,
      supervisorId: raw.supervisorId || null,
      created: raw.created,
      lastActivity: raw.lastActivity,
      issueType: raw.issueType,
      pendingAction: raw.pendingAction,
    };
  });
}

export function getConversationById(id) {
  const filePath = join(DATA_DIR, 'conversations', `${id}.json`);
  try {
    return JSON.parse(readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

// ─── Customers ────────────────────────────────────────────────

export function getAllCustomers() {
  const filePath = join(DATA_DIR, 'customers', 'customers.json');
  return JSON.parse(readFileSync(filePath, 'utf-8'));
}

export function getCustomerById(id) {
  const customers = getAllCustomers();
  return customers.find(c => c.id === id) || null;
}

// ─── Users / Roles ────────────────────────────────────────────

export function getAllUsers() {
  const filePath = join(DATA_DIR, 'roles', 'users.json');
  return JSON.parse(readFileSync(filePath, 'utf-8'));
}

export function getUserById(id) {
  const users = getAllUsers();
  return users.find(u => u.id === id) || null;
}

// ─── Disposition Codes ────────────────────────────────────────

export function getDispositionCodes() {
  const filePath = join(DATA_DIR, 'disposition', 'codes.json');
  return JSON.parse(readFileSync(filePath, 'utf-8'));
}

// ─── Knowledge Base ───────────────────────────────────────────

const ISSUE_TO_KNOWLEDGE_MAP = {
  'service-outage':   ['service-outage-procedure.txt', 'refund-and-compensation-policy.txt'],
  'billing-dispute':  ['refund-and-compensation-policy.txt', 'escalation-protocol.txt'],
  'engineer-no-show': ['refund-and-compensation-policy.txt', 'escalation-protocol.txt'],
  'account-security': ['fraud-and-security-protocol.txt', 'escalation-protocol.txt'],
  'equipment-return': ['returns-and-equipment-policy.txt', 'refund-and-compensation-policy.txt'],
  'default':          ['refund-and-compensation-policy.txt', 'escalation-protocol.txt'],
};

export function getKnowledgeForIssue(issueType) {
  const knowledgeDir = join(DATA_DIR, 'knowledge');
  const filenames = ISSUE_TO_KNOWLEDGE_MAP[issueType] || ISSUE_TO_KNOWLEDGE_MAP['default'];

  return filenames.map(filename => {
    try {
      const content = readFileSync(join(knowledgeDir, filename), 'utf-8');
      return { filename, content };
    } catch {
      return { filename, content: '' };
    }
  });
}
