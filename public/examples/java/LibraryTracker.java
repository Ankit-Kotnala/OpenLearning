import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

/** A small in-memory library tracker for the Java foundations project. */
public class LibraryTracker {
    static final class LibraryItem {
        private final String id;
        private final String title;
        private boolean borrowed;

        LibraryItem(String id, String title) {
            this.id = id;
            this.title = title;
        }

        String id() { return id; }
        String title() { return title; }
        boolean changeLoan(boolean borrow) {
            if (borrowed == borrow) return false;
            borrowed = borrow;
            return true;
        }
        String display() { return id + " - " + title + (borrowed ? " [borrowed]" : " [available]"); }
    }

    private final List<LibraryItem> items = new ArrayList<>();
    private final Scanner input;

    LibraryTracker(Scanner input) {
        this.input = input;
    }

    private String readLine(String prompt) {
        System.out.print(prompt);
        return input.hasNextLine() ? input.nextLine().trim() : null;
    }

    private LibraryItem findById(String id) {
        return items.stream().filter(item -> item.id().equalsIgnoreCase(id)).findFirst().orElse(null);
    }

    private boolean addItem() {
        String id = readLine("ID: ");
        if (id == null) return false;
        String title = readLine("Title: ");
        if (title == null) return false;
        if (id.isEmpty() || title.isEmpty()) {
            System.out.println("ID and title are required.");
        } else if (findById(id) != null) {
            System.out.println("That ID already exists.");
        } else {
            LibraryItem item = new LibraryItem(id, title);
            items.add(item);
            System.out.println("Added: " + item.display());
        }
        return true;
    }

    private void listItems(List<LibraryItem> matches) {
        if (matches.isEmpty()) {
            System.out.println("No items found.");
            return;
        }
        for (LibraryItem item : matches) System.out.println(item.display());
    }

    private boolean findItems() {
        String query = readLine("Title contains: ");
        if (query == null) return false;
        if (query.isEmpty()) {
            System.out.println("Enter a search term.");
            return true;
        }
        String search = query.toLowerCase(Locale.ROOT);
        listItems(items.stream().filter(item -> item.title().toLowerCase(Locale.ROOT).contains(search)).toList());
        return true;
    }

    private boolean changeLoan(boolean borrow) {
        String id = readLine("ID: ");
        if (id == null) return false;
        LibraryItem item = findById(id);
        if (item == null) {
            System.out.println("Item not found.");
        } else if (!item.changeLoan(borrow)) {
            System.out.println(borrow ? "Item is already borrowed." : "Item is already available.");
        } else {
            System.out.println((borrow ? "Borrowed: " : "Returned: ") + item.display());
        }
        return true;
    }

    void run() {
        System.out.println("Commands: add, list, find, borrow, return, quit");
        while (true) {
            String command = readLine("> ");
            if (command == null) break;
            switch (command.toLowerCase(Locale.ROOT)) {
                case "add" -> { if (!addItem()) return; }
                case "list" -> listItems(items);
                case "find" -> { if (!findItems()) return; }
                case "borrow" -> { if (!changeLoan(true)) return; }
                case "return" -> { if (!changeLoan(false)) return; }
                case "quit" -> { System.out.println("Goodbye."); return; }
                default -> System.out.println("Choose add, list, find, borrow, return, or quit.");
            }
        }
    }

    public static void main(String[] args) {
        try (Scanner scanner = new Scanner(System.in)) {
            new LibraryTracker(scanner).run();
        }
    }
}
