interface MigrationBuilder {
  createTable(tableName: string, columns: Record<string, unknown>): void;
  addConstraint(tableName: string, constraintName: string, expression: { check: string }): void;
  dropTable(tableName: string): void;
  func(functionName: string): unknown;
}

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('tasks', {
    id: 'id',
    title: { type: 'varchar(255)', notNull: true },
    description: { type: 'text', notNull: true },
    status: { type: 'varchar(20)', notNull: true },
    priority: { type: 'varchar(10)', notNull: true },
    due_date: { type: 'date' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('now()') },
  });

  pgm.addConstraint('tasks', 'tasks_status_check', {
    check: "status IN ('TODO', 'IN_PROGRESS', 'DONE')",
  });

  pgm.addConstraint('tasks', 'tasks_priority_check', {
    check: "priority IN ('LOW', 'MEDIUM', 'HIGH')",
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('tasks');
}
