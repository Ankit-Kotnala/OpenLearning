#include <fstream>
#include <iostream>
#include <map>
#include <string>

// This introductory index treats ASCII letters and digits as word characters.
// Other bytes are separators; this is not Unicode word segmentation.
static bool word_character(unsigned char ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') ||
           (ch >= '0' && ch <= '9');
}

static char ascii_lower(unsigned char ch) {
    return static_cast<char>(ch >= 'A' && ch <= 'Z' ? ch + ('a' - 'A') : ch);
}

static void add_word(std::map<std::string, std::size_t>& counts, std::string& word) {
    if (!word.empty()) {
        ++counts[word];
        word.clear();
    }
}

int main(int argc, char* argv[]) {
    if (argc != 2) {
        std::cerr << "Usage: text-index FILE\n";
        return 2;
    }
    std::ifstream input(argv[1], std::ios::binary);
    if (!input) {
        std::cerr << "Cannot open input file.\n";
        return 1;
    }
    std::map<std::string, std::size_t> counts;
    std::string word;
    char ch;
    while (input.get(ch)) {
        auto byte = static_cast<unsigned char>(ch);
        if (word_character(byte)) word.push_back(ascii_lower(byte));
        else add_word(counts, word);
    }
    if (input.bad()) {
        std::cerr << "Error reading input file.\n";
        return 1;
    }
    add_word(counts, word);
    if (counts.empty()) {
        std::cout << "No words found.\n";
        return 0;
    }
    for (const auto& entry : counts) {
        std::cout << entry.first << ": " << entry.second << '\n';
    }
}
