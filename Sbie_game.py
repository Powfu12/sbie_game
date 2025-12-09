import pygame
import random
import sys

# ------------------ SETTINGS ------------------
WIDTH, HEIGHT = 1000, 650
FPS = 60
MAX_WRONG = 6
TITLE = "SBIE GAMES - Sky Hangman"
HINT_PENALTY = 1  # Wrong guesses added when using a hint

# Game states
STATE_MENU = "menu"
STATE_PLAYING = "playing"
STATE_GAME_OVER = "game_over"

# Colors
SKY_TOP = (135, 206, 250)
SKY_BOTTOM = (25, 90, 160)
WHITE = (255, 255, 255)
DEEP_BLUE = (10, 30, 70)
LIGHT_BLUE = (210, 230, 255)
MID_BLUE = (80, 130, 200)
RED = (220, 70, 70)
GREEN = (60, 190, 90)
GRAY = (200, 200, 210)
DARK_GRAY = (60, 60, 70)

# Greek alphabet (uppercase, without accents)
GREEK_ALPHABET = [
    "Α", "Β", "Γ", "Δ", "Ε", "Ζ",
    "Η", "Θ", "Ι", "Κ", "Λ", "Μ",
    "Ν", "Ξ", "Ο", "Π", "Ρ", "Σ",
    "Τ", "Υ", "Φ", "Χ", "Ψ", "Ω"
]

# Greek words with categories and difficulty (no accents to keep it simple)
WORDS = [
    # Σχολείο (School)
    {"word": "ΣΧΟΛΕΙΟ", "category": "Σχολείο", "difficulty": "easy"},
    {"word": "ΜΑΘΗΤΗΣ", "category": "Σχολείο", "difficulty": "easy"},
    {"word": "ΒΙΒΛΙΟ", "category": "Σχολείο", "difficulty": "easy"},
    {"word": "ΚΑΘΗΓΗΤΗΣ", "category": "Σχολείο", "difficulty": "medium"},
    {"word": "ΜΟΛΥΒΙ", "category": "Σχολείο", "difficulty": "easy"},
    {"word": "ΤΕΤΡΑΔΙΟ", "category": "Σχολείο", "difficulty": "medium"},
    {"word": "ΠΙΝΑΚΑΣ", "category": "Σχολείο", "difficulty": "easy"},

    # Τεχνολογία (Technology)
    {"word": "ΥΠΟΛΟΓΙΣΤΗΣ", "category": "Τεχνολογία", "difficulty": "hard"},
    {"word": "ΠΡΟΓΡΑΜΜΑ", "category": "Τεχνολογία", "difficulty": "medium"},
    {"word": "ΔΙΑΔΙΚΤΥΟ", "category": "Τεχνολογία", "difficulty": "hard"},
    {"word": "ΙΣΤΟΣΕΛΙΔΑ", "category": "Τεχνολογία", "difficulty": "hard"},
    {"word": "ΚΙΝΗΤΟ", "category": "Τεχνολογία", "difficulty": "easy"},
    {"word": "TABLET", "category": "Τεχνολογία", "difficulty": "easy"},
    {"word": "ΨΗΦΙΑΚΟΣ", "category": "Τεχνολογία", "difficulty": "medium"},

    # Φύση (Nature)
    {"word": "ΘΑΛΑΣΣΑ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΟΥΡΑΝΟΣ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΣΥΝΝΕΦΟ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΒΟΥΝΟ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΠΟΤΑΜΙ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΔΑΣΟΣ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΛΟΥΛΟΥΔΙ", "category": "Φύση", "difficulty": "medium"},
    {"word": "ΠΕΤΑΛΟΥΔΑ", "category": "Φύση", "difficulty": "medium"},
    {"word": "ΗΛΙΟΣ", "category": "Φύση", "difficulty": "easy"},
    {"word": "ΦΕΓΓΑΡΙ", "category": "Φύση", "difficulty": "easy"},

    # Χώρες/Πόλεις (Countries/Cities)
    {"word": "ΕΛΛΑΔΑ", "category": "Χώρα", "difficulty": "easy"},
    {"word": "ΑΘΗΝΑ", "category": "Πόλη", "difficulty": "easy"},
    {"word": "ΘΕΣΣΑΛΟΝΙΚΗ", "category": "Πόλη", "difficulty": "hard"},
    {"word": "ΚΡΗΤΗ", "category": "Νησί", "difficulty": "easy"},
    {"word": "ΡΟΔΟΣ", "category": "Νησί", "difficulty": "easy"},
    {"word": "ΚΥΠΡΟΣ", "category": "Χώρα", "difficulty": "easy"},

    # Αθλητισμός (Sports)
    {"word": "ΠΟΔΟΣΦΑΙΡΟ", "category": "Αθλητισμός", "difficulty": "hard"},
    {"word": "ΜΠΑΣΚΕΤ", "category": "Αθλητισμός", "difficulty": "easy"},
    {"word": "ΚΟΛΥΜΒΗΣΗ", "category": "Αθλητισμός", "difficulty": "medium"},
    {"word": "ΤΕΝΙΣ", "category": "Αθλητισμός", "difficulty": "easy"},
    {"word": "ΒΟΛΕΪ", "category": "Αθλητισμός", "difficulty": "easy"},
    {"word": "ΓΥΜΝΑΣΤΗΡΙΟ", "category": "Αθλητισμός", "difficulty": "hard"},

    # Καθημερινά (Daily Life)
    {"word": "ΤΡΑΠΕΖΑ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΣΠΙΤΙ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΟΙΚΟΓΕΝΕΙΑ", "category": "Καθημερινά", "difficulty": "medium"},
    {"word": "ΦΑΓΗΤΟ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΝΕΡΟ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΨΩΜΙ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΚΑΦΕΣ", "category": "Καθημερινά", "difficulty": "easy"},
    {"word": "ΕΣΤΙΑΤΟΡΙΟ", "category": "Καθημερινά", "difficulty": "hard"},

    # Μεταφορές (Transportation)
    {"word": "ΑΕΡΟΠΛΑΝΟ", "category": "Μεταφορές", "difficulty": "medium"},
    {"word": "ΑΥΤΟΚΙΝΗΤΟ", "category": "Μεταφορές", "difficulty": "hard"},
    {"word": "ΛΕΩΦΟΡΕΙΟ", "category": "Μεταφορές", "difficulty": "medium"},
    {"word": "ΤΡΕΝΟ", "category": "Μεταφορές", "difficulty": "easy"},
    {"word": "ΠΛΟΙΟ", "category": "Μεταφορές", "difficulty": "easy"},
    {"word": "ΠΟΔΗΛΑΤΟ", "category": "Μεταφορές", "difficulty": "medium"},
    {"word": "ΜΕΤΡΟ", "category": "Μεταφορές", "difficulty": "easy"},

    # Ζώα (Animals)
    {"word": "ΣΚΥΛΟΣ", "category": "Ζώα", "difficulty": "easy"},
    {"word": "ΓΑΤΑ", "category": "Ζώα", "difficulty": "easy"},
    {"word": "ΨΑΡΙ", "category": "Ζώα", "difficulty": "easy"},
    {"word": "ΠΟΥΛΙ", "category": "Ζώα", "difficulty": "easy"},
    {"word": "ΛΕΟΝΤAΡΙ", "category": "Ζώα", "difficulty": "medium"},
    {"word": "ΕΛΕΦΑΝΤΑΣ", "category": "Ζώα", "difficulty": "hard"},
    {"word": "ΔΕΛΦΙΝΙ", "category": "Ζώα", "difficulty": "easy"},

    # Χρώματα (Colors)
    {"word": "ΚΟΚΚΙΝΟ", "category": "Χρώμα", "difficulty": "easy"},
    {"word": "ΜΠΛΕ", "category": "Χρώμα", "difficulty": "easy"},
    {"word": "ΠΡΑΣΙΝΟ", "category": "Χρώμα", "difficulty": "easy"},
    {"word": "ΚΙΤΡΙΝΟ", "category": "Χρώμα", "difficulty": "easy"},
    {"word": "ΑΣΠΡΟ", "category": "Χρώμα", "difficulty": "easy"},
    {"word": "ΜΑΥΡΟ", "category": "Χρώμα", "difficulty": "easy"},
]

# ------------------ INIT ------------------
pygame.init()
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption(TITLE)
clock = pygame.time.Clock()

# Fonts with fallback
def load_font(name, size, bold=False):
    """Load font with fallback to default if not available"""
    try:
        return pygame.font.SysFont(name, size, bold=bold)
    except:
        return pygame.font.Font(None, size)

title_font = load_font("Arial", 52, bold=True)
word_font = load_font("Arial", 64, bold=True)
info_font = load_font("Arial", 26)
small_font = load_font("Arial", 22)
keyboard_font = load_font("Arial", 26, bold=True)
menu_font = load_font("Arial", 36, bold=True)
button_font = load_font("Arial", 28, bold=True)

# Game state
game_state = STATE_MENU
selected_difficulty = "all"  # "easy", "medium", "hard", "all"

# Score tracking
score = {"wins": 0, "losses": 0, "current_streak": 0, "best_streak": 0, "hints_used": 0}

# ------------------ CLOUDS ------------------
def create_clouds(num=7):
    clouds = []
    for _ in range(num):
        x = random.randint(0, WIDTH)
        y = random.randint(20, HEIGHT // 2)
        speed = random.uniform(0.2, 0.7)
        size = random.randint(70, 140)
        clouds.append([x, y, speed, size])
    return clouds

clouds = create_clouds()

def draw_sky_background():
    # Vertical gradient sky
    for i in range(HEIGHT):
        t = i / HEIGHT
        r = int(SKY_TOP[0] * (1 - t) + SKY_BOTTOM[0] * t)
        g = int(SKY_TOP[1] * (1 - t) + SKY_BOTTOM[1] * t)
        b = int(SKY_TOP[2] * (1 - t) + SKY_BOTTOM[2] * t)
        pygame.draw.line(screen, (r, g, b), (0, i), (WIDTH, i))

    # Move and draw clouds
    for cloud in clouds:
        x, y, speed, size = cloud
        x += speed
        if x - size > WIDTH:
            x = -size
            y = random.randint(20, HEIGHT // 2)
        cloud[0] = x

        # Cloud body (overlapping ellipses)
        base_rect = pygame.Rect(0, 0, size, size // 2)
        base_rect.center = (x, y)
        pygame.draw.ellipse(screen, WHITE, base_rect)

        for offset_x, offset_y, scale in [
            (-size * 0.35, -size * 0.15, 0.8),
            (size * 0.25, -size * 0.2, 0.7),
            (size * 0.05, size * 0.05, 0.6),
        ]:
            r = pygame.Rect(0, 0, size * scale, (size // 2) * scale)
            r.center = (x + offset_x, y + offset_y)
            pygame.draw.ellipse(screen, WHITE, r)

# ------------------ GAME LOGIC ------------------
def pick_word(difficulty="all"):
    """Pick a word based on selected difficulty"""
    if difficulty == "all":
        return random.choice(WORDS)
    else:
        filtered = [w for w in WORDS if w["difficulty"] == difficulty]
        if not filtered:
            return random.choice(WORDS)
        return random.choice(filtered)

def reset_game():
    global game_state
    chosen = pick_word(selected_difficulty)
    word = chosen["word"].upper()
    category = chosen["category"]
    difficulty = chosen["difficulty"]
    correct_letters = set()
    wrong_letters = set()
    wrong_guesses = 0
    game_over = False
    player_won = False
    hints_used = 0
    game_state = STATE_PLAYING
    return word, category, difficulty, correct_letters, wrong_letters, wrong_guesses, game_over, player_won, hints_used

word, category, difficulty, correct_letters, wrong_letters, wrong_guesses, game_over, player_won, hints_used = reset_game()

def use_hint():
    """Reveal one random unrevealed letter, with penalty"""
    global hints_used, wrong_guesses
    unrevealed = [ch for ch in word if ch.isalpha() and ch not in correct_letters]
    if unrevealed and wrong_guesses + HINT_PENALTY < MAX_WRONG:
        hints_used += 1
        score["hints_used"] += 1
        wrong_guesses += HINT_PENALTY
        hint_letter = random.choice(unrevealed)
        correct_letters.add(hint_letter)
        return hint_letter
    return None

def render_word(word, correct_letters, reveal_all=False):
    display = []
    for ch in word:
        if not ch.isalpha():
            display.append(ch)
        elif reveal_all or ch in correct_letters:
            display.append(ch)
        else:
            display.append("_")
    return " ".join(display)

def check_win(word, correct_letters):
    # Player wins if all alphabetic characters are guessed
    letters_in_word = {ch for ch in word if ch.isalpha()}
    return letters_in_word.issubset(correct_letters)

# ------------------ DRAW HELPERS ------------------
class Button:
    def __init__(self, x, y, width, height, text, color, hover_color, text_color=WHITE):
        self.rect = pygame.Rect(x, y, width, height)
        self.text = text
        self.color = color
        self.hover_color = hover_color
        self.text_color = text_color
        self.hovered = False

    def draw(self, font):
        color = self.hover_color if self.hovered else self.color
        pygame.draw.rect(screen, color, self.rect, border_radius=12)
        pygame.draw.rect(screen, WHITE, self.rect, width=2, border_radius=12)

        txt = font.render(self.text, True, self.text_color)
        txt_rect = txt.get_rect(center=self.rect.center)
        screen.blit(txt, txt_rect)

    def check_hover(self, pos):
        self.hovered = self.rect.collidepoint(pos)
        return self.hovered

    def is_clicked(self, pos):
        return self.rect.collidepoint(pos)

def draw_panel(rect, color_bg, border_color=None, radius=18, border_width=2):
    pygame.draw.rect(screen, color_bg, rect, border_radius=radius)
    if border_color:
        pygame.draw.rect(screen, border_color, rect, width=border_width, border_radius=radius)

def draw_title_bar():
    rect = pygame.Rect(0, 0, WIDTH, 90)
    pygame.draw.rect(screen, (0, 0, 0, 50), rect)
    # Logo / title
    title_surface = title_font.render("SBIE GAMES", True, WHITE)
    title_rect = title_surface.get_rect(midleft=(40 + title_surface.get_width() // 2, 45))
    screen.blit(title_surface, title_rect)

    subtitle = info_font.render("Sky Hangman", True, LIGHT_BLUE)
    subtitle_rect = subtitle.get_rect(midleft=(title_rect.right + 20, 48))
    screen.blit(subtitle, subtitle_rect)

    # Score display in top right
    score_text = f"Νίκες: {score['wins']} | Σειρά: {score['current_streak']}"
    score_surf = small_font.render(score_text, True, WHITE)
    score_rect = score_surf.get_rect(midright=(WIDTH - 30, 45))
    screen.blit(score_surf, score_rect)

def draw_hangman(base_x, base_y, wrong):
    """
    Base point (base_x, base_y) is the ground center.
    Draw gallows + man based on wrong guesses (0–6)
    """
    # Gallows color
    pole_color = (230, 230, 240)

    # Base
    pygame.draw.line(screen, pole_color, (base_x - 80, base_y), (base_x + 80, base_y), 8)
    # Vertical pole
    pygame.draw.line(screen, pole_color, (base_x - 40, base_y), (base_x - 40, base_y - 260), 8)
    # Top beam
    pygame.draw.line(screen, pole_color, (base_x - 40, base_y - 260), (base_x + 80, base_y - 260), 8)
    # Rope
    pygame.draw.line(screen, pole_color, (base_x + 80, base_y - 260), (base_x + 80, base_y - 210), 4)

    # Man (white)
    head_center = (base_x + 80, base_y - 185)
    body_start = (base_x + 80, base_y - 160)
    body_end = (base_x + 80, base_y - 110)
    arm_left_end = (base_x + 50, base_y - 135)
    arm_right_end = (base_x + 110, base_y - 135)
    leg_left_end = (base_x + 60, base_y - 60)
    leg_right_end = (base_x + 100, base_y - 60)

    if wrong >= 1:
        pygame.draw.circle(screen, WHITE, head_center, 22, 3)
    if wrong >= 2:
        pygame.draw.line(screen, WHITE, body_start, body_end, 4)
    if wrong >= 3:
        pygame.draw.line(screen, WHITE, body_start, arm_left_end, 4)
    if wrong >= 4:
        pygame.draw.line(screen, WHITE, body_start, arm_right_end, 4)
    if wrong >= 5:
        pygame.draw.line(screen, WHITE, body_end, leg_left_end, 4)
    if wrong >= 6:
        pygame.draw.line(screen, WHITE, body_end, leg_right_end, 4)

def draw_status_panel():
    panel_rect = pygame.Rect(40, 110, 290, 210)
    draw_panel(panel_rect, (0, 0, 0, 50), border_color=LIGHT_BLUE)

    # Category
    cat_label = small_font.render("Κατηγορία:", True, LIGHT_BLUE)
    screen.blit(cat_label, (panel_rect.x + 18, panel_rect.y + 18))
    cat_value = info_font.render(category, True, WHITE)
    screen.blit(cat_value, (panel_rect.x + 18, panel_rect.y + 45))

    # Difficulty
    diff_text = f"Δυσκολία: {difficulty.upper()}"
    diff_surf = small_font.render(diff_text, True, GRAY)
    screen.blit(diff_surf, (panel_rect.x + 18, panel_rect.y + 80))

    # Attempts
    attempts_text = f"Λάθη: {wrong_guesses} / {MAX_WRONG}"
    attempts_color = RED if wrong_guesses >= MAX_WRONG - 1 else WHITE
    attempts_surf = info_font.render(attempts_text, True, attempts_color)
    screen.blit(attempts_surf, (panel_rect.x + 18, panel_rect.y + 105))

    # Small bar for remaining attempts
    bar_x = panel_rect.x + 18
    bar_y = panel_rect.y + 140
    bar_w = panel_rect.width - 36
    bar_h = 20
    draw_panel(pygame.Rect(bar_x, bar_y, bar_w, bar_h), DARK_GRAY, border_color=None, radius=10)
    remaining_ratio = max(0, (MAX_WRONG - wrong_guesses) / MAX_WRONG)
    inner_w = int(bar_w * remaining_ratio)
    if inner_w > 0:
        color = GREEN if remaining_ratio > 0.5 else RED
        draw_panel(pygame.Rect(bar_x, bar_y, inner_w, bar_h), color, border_color=None, radius=10)

    # Hint button
    if not game_over:
        hint_btn_rect = pygame.Rect(panel_rect.x + 18, panel_rect.y + 170, panel_rect.width - 36, 35)
        can_use_hint = wrong_guesses + HINT_PENALTY < MAX_WRONG and any(ch.isalpha() and ch not in correct_letters for ch in word)
        btn_color = MID_BLUE if can_use_hint else DARK_GRAY
        draw_panel(hint_btn_rect, btn_color, border_color=WHITE, radius=10)
        hint_text = f"Βοήθεια (H) [{hints_used}]"
        hint_surf = small_font.render(hint_text, True, WHITE)
        hint_rect = hint_surf.get_rect(center=hint_btn_rect.center)
        screen.blit(hint_surf, hint_rect)
        return hint_btn_rect
    return None

def draw_word_panel():
    panel_rect = pygame.Rect(350, 110, WIDTH - 390, 200)
    draw_panel(panel_rect, (0, 0, 0, 50), border_color=LIGHT_BLUE)

    # Word - scale font size based on word length
    reveal_all = game_over
    display_word = render_word(word, correct_letters, reveal_all=reveal_all)

    # Dynamically adjust font size for long words
    test_surface = word_font.render(display_word, True, WHITE)
    if test_surface.get_width() > panel_rect.width - 40:
        # Use smaller font for long words
        scaled_font = load_font("Arial", 48, bold=True)
        word_surface = scaled_font.render(display_word, True, WHITE)
        # If still too big, scale down more
        if word_surface.get_width() > panel_rect.width - 40:
            scaled_font = load_font("Arial", 36, bold=True)
            word_surface = scaled_font.render(display_word, True, WHITE)
    else:
        word_surface = test_surface

    word_rect = word_surface.get_rect(center=(panel_rect.centerx, panel_rect.centery - 10))
    screen.blit(word_surface, word_rect)

    # Instructions
    if not game_over:
        instr_text = "Πληκτρολόγησε γράμματα ή κάνε κλικ στα πλήκτρα"
        instr_surf = small_font.render(instr_text, True, LIGHT_BLUE)
        instr_rect = instr_surf.get_rect(center=(panel_rect.centerx, panel_rect.bottom - 25))
        screen.blit(instr_surf, instr_rect)

def draw_keyboard_panel():
    panel_rect = pygame.Rect(40, HEIGHT - 195, WIDTH - 80, 145)
    draw_panel(panel_rect, (0, 0, 0, 50), border_color=LIGHT_BLUE)

    # Draw Greek alphabet as on-screen keyboard
    margin_x = panel_rect.x + 30
    margin_y = panel_rect.y + 20
    spacing_x = 45
    spacing_y = 50
    letters_per_row = 12
    button_size = 38

    for i, letter in enumerate(GREEK_ALPHABET):
        row = i // letters_per_row
        col = i % letters_per_row
        x = margin_x + col * spacing_x
        y = margin_y + row * spacing_y

        rect = pygame.Rect(x, y, button_size, button_size)

        # Determine button state
        if letter in correct_letters:
            bg = GREEN
            fg = WHITE
        elif letter in wrong_letters:
            bg = RED
            fg = WHITE
        else:
            bg = MID_BLUE
            fg = WHITE

        # Draw button with better styling
        pygame.draw.rect(screen, bg, rect, border_radius=8)
        if letter not in correct_letters and letter not in wrong_letters:
            # Add hover effect for unclicked letters
            pygame.draw.rect(screen, WHITE, rect, width=2, border_radius=8)
        else:
            pygame.draw.rect(screen, (200, 200, 200), rect, width=1, border_radius=8)

        txt = keyboard_font.render(letter, True, fg)
        txt_rect = txt.get_rect(center=rect.center)
        screen.blit(txt, txt_rect)

    return margin_x, margin_y, spacing_x, spacing_y, letters_per_row, button_size

def draw_game_over_panel():
    if not game_over:
        return

    panel_rect = pygame.Rect(WIDTH // 2 - 280, HEIGHT // 2 - 100, 560, 220)
    bg_color = (0, 0, 0, 80)
    draw_panel(panel_rect, bg_color, border_color=WHITE)

    if player_won:
        msg = "ΚΕΡΔΙΣΕΣ! 🎉"
        color = GREEN
    else:
        msg = "ΕΧΑΣΕΣ!"
        color = RED

    msg_surf = info_font.render(msg, True, color)
    msg_rect = msg_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 35))
    screen.blit(msg_surf, msg_rect)

    # Show correct word
    word_text = f"Η λέξη ήταν: {word}"
    word_surf = info_font.render(word_text, True, WHITE)
    word_rect = word_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 70))
    screen.blit(word_surf, word_rect)

    # Score stats
    stats_text = f"Νίκες: {score['wins']} | Ήττες: {score['losses']} | Σειρά: {score['current_streak']}"
    stats_surf = small_font.render(stats_text, True, LIGHT_BLUE)
    stats_rect = stats_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 110))
    screen.blit(stats_surf, stats_rect)

    if hints_used > 0:
        hint_text = f"Βοήθειες που χρησιμοποιήθηκαν: {hints_used}"
        hint_surf = small_font.render(hint_text, True, GRAY)
        hint_rect = hint_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 140))
        screen.blit(hint_surf, hint_rect)

    restart_text = "ENTER: Ξαναπαίξε | M: Μενού"
    restart_surf = small_font.render(restart_text, True, LIGHT_BLUE)
    restart_rect = restart_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 175))
    screen.blit(restart_surf, restart_rect)

def draw_menu():
    """Draw the main menu"""
    draw_sky_background()

    # Title
    title_surface = title_font.render("SBIE GAMES", True, WHITE)
    title_rect = title_surface.get_rect(center=(WIDTH // 2, 100))
    screen.blit(title_surface, title_rect)

    subtitle = menu_font.render("Sky Hangman", True, LIGHT_BLUE)
    subtitle_rect = subtitle.get_rect(center=(WIDTH // 2, 160))
    screen.blit(subtitle, subtitle_rect)

    # Main panel
    panel_rect = pygame.Rect(WIDTH // 2 - 300, 220, 600, 380)
    draw_panel(panel_rect, (0, 0, 0, 40), border_color=LIGHT_BLUE)

    # Difficulty selection
    diff_label = info_font.render("Επίλεξε Δυσκολία:", True, WHITE)
    screen.blit(diff_label, (panel_rect.centerx - 100, panel_rect.y + 30))

    # Difficulty buttons
    y_pos = panel_rect.y + 80
    button_width = 250
    button_height = 50
    spacing = 65

    difficulties = [
        ("all", "Όλες", MID_BLUE),
        ("easy", "Εύκολο", GREEN),
        ("medium", "Μεσαίο", (255, 165, 0)),  # Orange
        ("hard", "Δύσκολο", RED)
    ]

    diff_buttons = []
    for i, (diff_key, diff_name, color) in enumerate(difficulties):
        btn = Button(
            panel_rect.centerx - button_width // 2,
            y_pos + i * spacing,
            button_width,
            button_height,
            diff_name,
            color if diff_key == selected_difficulty else DARK_GRAY,
            color,
            WHITE
        )
        diff_buttons.append((diff_key, btn))

    # Score display
    stats_y = panel_rect.bottom - 90
    total_games = score['wins'] + score['losses']
    win_rate = (score['wins'] / total_games * 100) if total_games > 0 else 0

    stats_lines = [
        f"Νίκες: {score['wins']} | Ήττες: {score['losses']} | Ποσοστό: {win_rate:.1f}%",
        f"Καλύτερη Σειρά: {score['best_streak']} | Τρέχουσα: {score['current_streak']}"
    ]

    for i, line in enumerate(stats_lines):
        stats_surf = small_font.render(line, True, LIGHT_BLUE)
        stats_rect = stats_surf.get_rect(center=(panel_rect.centerx, stats_y + i * 30))
        screen.blit(stats_surf, stats_rect)

    return diff_buttons

# ------------------ MAIN LOOP ------------------
running = True
hint_btn_rect = None
diff_buttons = []
keyboard_layout = None

while running:
    clock.tick(FPS)
    mouse_pos = pygame.mouse.get_pos()

    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

        if event.type == pygame.MOUSEBUTTONDOWN:
            if event.button == 1:  # Left click
                if game_state == STATE_MENU:
                    # Check difficulty button clicks
                    for diff_key, btn in diff_buttons:
                        if btn.is_clicked(mouse_pos):
                            selected_difficulty = diff_key
                            word, category, difficulty, correct_letters, wrong_letters, wrong_guesses, game_over, player_won, hints_used = reset_game()

                elif game_state == STATE_PLAYING and not game_over:
                    # Check hint button click
                    if hint_btn_rect and hint_btn_rect.collidepoint(mouse_pos):
                        use_hint()

                    # Check keyboard letter clicks using layout from draw function
                    if keyboard_layout:
                        margin_x, margin_y, spacing_x, spacing_y, letters_per_row, button_size = keyboard_layout

                        for i, letter in enumerate(GREEK_ALPHABET):
                            if letter in correct_letters or letter in wrong_letters:
                                continue

                            row = i // letters_per_row
                            col = i % letters_per_row
                            x = margin_x + col * spacing_x
                            y = margin_y + row * spacing_y
                            rect = pygame.Rect(x, y, button_size, button_size)

                            if rect.collidepoint(mouse_pos):
                                if letter in word:
                                    correct_letters.add(letter)
                                    if check_win(word, correct_letters):
                                        game_over = True
                                        player_won = True
                                        score["wins"] += 1
                                        score["current_streak"] += 1
                                        if score["current_streak"] > score["best_streak"]:
                                            score["best_streak"] = score["current_streak"]
                                else:
                                    wrong_letters.add(letter)
                                    wrong_guesses += 1
                                    if wrong_guesses >= MAX_WRONG:
                                        game_over = True
                                        player_won = False
                                        score["losses"] += 1
                                        score["current_streak"] = 0
                                break

        if event.type == pygame.KEYDOWN:
            if game_state == STATE_MENU:
                # Start game with any key press in menu
                if event.key in [pygame.K_RETURN, pygame.K_SPACE]:
                    word, category, difficulty, correct_letters, wrong_letters, wrong_guesses, game_over, player_won, hints_used = reset_game()

            elif game_state == STATE_PLAYING:
                if game_over:
                    if event.key == pygame.K_RETURN:
                        word, category, difficulty, correct_letters, wrong_letters, wrong_guesses, game_over, player_won, hints_used = reset_game()
                    elif event.key == pygame.K_m:
                        game_state = STATE_MENU
                    continue

                # Hint with H key
                if event.key == pygame.K_h:
                    use_hint()
                    continue

                # Use unicode so it works with Greek keyboard
                letter = event.unicode.strip().upper()
                if len(letter) == 1 and letter.isalpha():
                    # Optional: only care about Greek letters
                    if letter not in GREEK_ALPHABET:
                        continue

                    if letter in correct_letters or letter in wrong_letters:
                        continue  # already guessed

                    if letter in word:
                        correct_letters.add(letter)
                        if check_win(word, correct_letters):
                            game_over = True
                            player_won = True
                            score["wins"] += 1
                            score["current_streak"] += 1
                            if score["current_streak"] > score["best_streak"]:
                                score["best_streak"] = score["current_streak"]
                    else:
                        wrong_letters.add(letter)
                        wrong_guesses += 1
                        if wrong_guesses >= MAX_WRONG:
                            game_over = True
                            player_won = False
                            score["losses"] += 1
                            score["current_streak"] = 0

    # ---------- DRAW ----------
    if game_state == STATE_MENU:
        diff_buttons = draw_menu()
        # Update button hover states
        for _, btn in diff_buttons:
            btn.check_hover(mouse_pos)
            btn.draw(button_font)

    elif game_state == STATE_PLAYING:
        draw_sky_background()
        draw_title_bar()

        # Left: status panel and gallows
        hint_btn_rect = draw_status_panel()
        draw_hangman(base_x=185, base_y=430, wrong=wrong_guesses)

        # Center/right: word + keyboard
        draw_word_panel()
        keyboard_layout = draw_keyboard_panel()
        draw_game_over_panel()

    pygame.display.flip()

pygame.quit()
sys.exit()
