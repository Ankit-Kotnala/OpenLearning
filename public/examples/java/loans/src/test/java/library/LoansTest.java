package library;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class LoansTest {
    private Connection db;

    @BeforeEach void prepare() throws SQLException {
        db = DriverManager.getConnection("jdbc:h2:mem:");
        try (var sql = db.createStatement()) {
            sql.execute("CREATE TABLE copies (id INT PRIMARY KEY, available BOOLEAN NOT NULL)");
            sql.execute("CREATE TABLE receipts (id INT PRIMARY KEY, copy_id INT REFERENCES copies(id))");
            sql.executeUpdate("INSERT INTO copies VALUES (1, TRUE), (2, TRUE)");
        }
        db.setAutoCommit(false);
    }

    @AfterEach void close() throws SQLException {
        if (db != null) {
            try { db.rollback(); }
            finally { db.close(); }
        }
    }

    private boolean available(int id) throws SQLException {
        try (var query = db.prepareStatement("SELECT available FROM copies WHERE id = ?")) {
            query.setInt(1, id);
            try (var rows = query.executeQuery()) {
                assertTrue(rows.next());
                return rows.getBoolean("available");
            }
        }
    }

    @Test void commitsOneLoan() throws SQLException {
        Loans.borrow(db, 1, 10);
        db.rollback(); // An uncommitted change would now disappear.
        assertFalse(available(1));
        assertTrue(available(2));
    }

    @Test void rejectsRepeatBorrow() throws SQLException {
        Loans.borrow(db, 1, 10);
        var error = assertThrows(SQLException.class, () -> Loans.borrow(db, 1, 11));
        assertEquals("unavailable", error.getMessage());
        assertFalse(available(1));
    }

    @Test void duplicateReceiptRestoresSecondCopy() throws SQLException {
        Loans.borrow(db, 1, 10);
        assertThrows(SQLException.class, () -> Loans.borrow(db, 2, 10));
        assertTrue(available(2));
        assertFalse(available(1));
        Loans.borrow(db, 2, 11);
        assertFalse(available(2));
    }
}
