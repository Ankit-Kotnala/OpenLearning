package library;

import java.sql.Connection;
import java.sql.SQLException;

public final class Loans {
    private Loans() {}

    // The caller owns a dedicated connection with auto-commit disabled.
    // One call owns the whole transaction. Do not include unrelated work.
    public static void borrow(Connection db, int copy, int receipt) throws SQLException {
        if (db.getAutoCommit()) throw new IllegalStateException("transaction required");
        try {
            try (var update = db.prepareStatement(
                    "UPDATE copies SET available = FALSE WHERE id = ? AND available = TRUE")) {
                update.setInt(1, copy);
                if (update.executeUpdate() != 1) throw new SQLException("unavailable");
            }
            try (var add = db.prepareStatement(
                    "INSERT INTO receipts (id, copy_id) VALUES (?, ?)")) {
                add.setInt(1, receipt);
                add.setInt(2, copy);
                add.executeUpdate();
            }
            db.commit();
        } catch (SQLException | RuntimeException failure) {
            try {
                db.rollback();
            } catch (SQLException cleanup) {
                failure.addSuppressed(cleanup);
            }
            throw failure;
        }
    }
}
