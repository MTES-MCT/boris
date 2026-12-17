import { MigrationInterface, QueryRunner } from 'typeorm';

export class GeneralizeHistoricalImports1795800000000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "eligibility_simulation" RENAME COLUMN "isFromLandbot" TO "isHistoricalImport"',
    );
    await queryRunner.query(
      'ALTER TABLE "eligibility_simulation" RENAME COLUMN "landbotDate" TO "originalSubmissionDate"',
    );

    // Keep the email-provided statistic without pointing at a real mailbox.
    await queryRunner.query(`
      UPDATE "eligibility_simulation"
      SET email = 'historical-import@example.invalid'
      WHERE "isHistoricalImport" AND email = 'landbot-customer@landbot.com'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Keep the non-deliverable placeholder even on rollback.
    await queryRunner.query(
      'ALTER TABLE "eligibility_simulation" RENAME COLUMN "originalSubmissionDate" TO "landbotDate"',
    );
    await queryRunner.query(
      'ALTER TABLE "eligibility_simulation" RENAME COLUMN "isHistoricalImport" TO "isFromLandbot"',
    );
  }
}
