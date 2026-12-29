import pg from 'pg';
import type { PendingSubmission, SubmissionStore } from './types';

const { Pool } = pg;

export class PostgresSubmissionStore implements SubmissionStore {
  private readonly pool: pg.Pool;

  constructor(databaseUrl: string) {
    this.pool = new Pool({
      connectionString: databaseUrl,
      max: 3,
      ssl: databaseUrl.includes('localhost') ? undefined : { rejectUnauthorized: false }
    });
  }

  async createPending(submission: PendingSubmission): Promise<PendingSubmission> {
    await this.pool.query(
      `insert into kaarb_submissions (
        id, status, created_at, edition_id, model_name, model_vendor,
        contact_email, notes, answers, client_key_hash
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10)`,
      [
        submission.id,
        submission.status,
        submission.createdAt,
        submission.editionId,
        submission.modelName,
        submission.modelVendor,
        submission.contactEmail,
        submission.notes,
        JSON.stringify(submission.answers),
        submission.clientKeyHash
      ]
    );
    return submission;
  }

  async getById(id: string): Promise<PendingSubmission | null> {
    const result = await this.pool.query(
      `select id, status, created_at, edition_id, model_name, model_vendor,
              contact_email, notes, answers, client_key_hash
         from kaarb_submissions
        where id = $1`,
      [id]
    );
    const row = result.rows[0];
    if (!row) return null;
    return {
      id: row.id,
      status: 'pending',
      createdAt: new Date(row.created_at).toISOString(),
      editionId: row.edition_id,
      modelName: row.model_name,
      modelVendor: row.model_vendor,
      contactEmail: row.contact_email,
      notes: row.notes,
      answers: row.answers,
      clientKeyHash: row.client_key_hash
    };
  }

  async countRecentByClient(clientKeyHash: string, sinceIso: string): Promise<number> {
    const result = await this.pool.query(
      `select count(*)::int as count
         from kaarb_submissions
        where client_key_hash = $1
          and created_at >= $2::timestamptz`,
      [clientKeyHash, sinceIso]
    );
    return result.rows[0]?.count ?? 0;
  }
}
