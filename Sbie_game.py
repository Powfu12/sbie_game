import pygame
import random
import sys

# ------------------ SETTINGS ------------------
WIDTH, HEIGHT = 1000, 650
FPS = 60
MAX_WRONG = 6
TITLE = "SBIE GAMES - Sky Hangman"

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

# Greek words with categories (no accents to keep it simple)
WORDS = [
    {"word": "ΣΧΟΛΕΙΟ", "category": "Σχολείο"},
    {"word": "ΜΑΘΗΤΗΣ", "category": "Σχολείο"},
    {"word": "ΒΙΒΛΙΟ", "category": "Σχολείο"},
    {"word": "ΥΠΟΛΟΓΙΣΤΗΣ", "category": "Τεχνολογία"},
    {"word": "ΠΡΟΓΡΑΜΜΑ", "category": "Τεχνολογία"},
    {"word": "ΔΙΑΔΙΚΤΥΟ", "category": "Τεχνολογία"},
    {"word": "ΙΣΤΟΣΕΛΙΔΑ", "category": "Τεχνολογία"},
    {"word": "ΘΑΛΑΣΣΑ", "category": "Φύση"},
    {"word": "ΟΥΡΑΝΟΣ", "category": "Φύση"},
    {"word": "ΣΥΝΝΕΦΟ", "category": "Φύση"},
    {"word": "ΕΛΛΑΔΑ", "category": "Χώρα"},
    {"word": "ΑΘΗΝΑ", "category": "Πόλη"},
    {"word": "ΠΟΔΟΣΦΑΙΡΟ", "category": "Αθλητισμός"},
    {"word": "ΜΠΑΣΚΕΤ", "category": "Αθλητισμός"},
    {"word": "ΚΙΝΗΤΟ", "category": "Καθημερινά"},
    {"word": "ΤΡΑΠΕΖΑ", "category": "Καθημερινά"},
    {"word": "ΑΕΡΟΠΛΑΝΟ", "category": "Μεταφορές"},
    {"word": "ΑΥΤΟΚΙΝΗΤΟ", "category": "Μεταφορές"},
]

# ------------------ INIT ------------------
pygame.init()
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption(TITLE)
clock = pygame.time.Clock()

# Fonts
title_font = pygame.font.SysFont("Arial", 52, bold=True)
word_font = pygame.font.SysFont("Arial", 64, bold=True)
info_font = pygame.font.SysFont("Arial", 26)
small_font = pygame.font.SysFont("Arial", 22)
keyboard_font = pygame.font.SysFont("Arial", 26, bold=True)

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
def pick_word():
    return random.choice(WORDS)

def reset_game():
    chosen = pick_word()
    word = chosen["word"].upper()
    category = chosen["category"]
    correct_letters = set()
    wrong_letters = set()
    wrong_guesses = 0
    game_over = False
    player_won = False
    return word, category, correct_letters, wrong_letters, wrong_guesses, game_over, player_won

word, category, correct_letters, wrong_letters, wrong_guesses, game_over, player_won = reset_game()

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

    subtitle = info_font.render("Sky Hangman - Μάντεψε τη λέξη πριν χαθούν οι προσπάθειες!", True, LIGHT_BLUE)
    subtitle_rect = subtitle.get_rect(midleft=(title_rect.right + 20, 48))
    screen.blit(subtitle, subtitle_rect)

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
        pygame.draw.line(screen, body_start, arm_right_end, 4)
    if wrong >= 5:
        pygame.draw.line(screen, body_end, leg_left_end, 4)
    if wrong >= 6:
        pygame.draw.line(screen, body_end, leg_right_end, 4)

def draw_status_panel():
    panel_rect = pygame.Rect(40, 100, 290, 160)
    draw_panel(panel_rect, (0, 0, 0, 0), border_color=LIGHT_BLUE)

    # Category
    cat_label = info_font.render("Κατηγορία:", True, LIGHT_BLUE)
    screen.blit(cat_label, (panel_rect.x + 18, panel_rect.y + 20))
    cat_value = info_font.render(category, True, WHITE)
    screen.blit(cat_value, (panel_rect.x + 120, panel_rect.y + 20))

    # Attempts
    attempts_text = f"Λάθη: {wrong_guesses} / {MAX_WRONG}"
    attempts_color = RED if wrong_guesses >= MAX_WRONG - 1 else LIGHT_BLUE
    attempts_surf = info_font.render(attempts_text, True, attempts_color)
    screen.blit(attempts_surf, (panel_rect.x + 18, panel_rect.y + 60))

    # Small bar for remaining attempts
    bar_x = panel_rect.x + 18
    bar_y = panel_rect.y + 100
    bar_w = panel_rect.width - 36
    bar_h = 18
    draw_panel(pygame.Rect(bar_x, bar_y, bar_w, bar_h), DARK_GRAY, border_color=None, radius=10)
    remaining_ratio = max(0, (MAX_WRONG - wrong_guesses) / MAX_WRONG)
    inner_w = int(bar_w * remaining_ratio)
    if inner_w > 0:
        color = GREEN if remaining_ratio > 0.5 else RED
        draw_panel(pygame.Rect(bar_x, bar_y, inner_w, bar_h), color, border_color=None, radius=10)

def draw_word_panel():
    panel_rect = pygame.Rect(330, 120, WIDTH - 370, 180)
    draw_panel(panel_rect, (0, 0, 0, 40), border_color=LIGHT_BLUE)

    # Word
    reveal_all = game_over
    display_word = render_word(word, correct_letters, reveal_all=reveal_all)
    word_surface = word_font.render(display_word, True, WHITE)
    word_rect = word_surface.get_rect(center=(panel_rect.centerx, panel_rect.centery - 10))
    screen.blit(word_surface, word_rect)

    # Instructions
    if not game_over:
        instr_text = "Πληκτρολόγησε ελληνικά γράμματα στο πληκτρολόγιο."
        instr_surf = small_font.render(instr_text, True, LIGHT_BLUE)
        instr_rect = instr_surf.get_rect(center=(panel_rect.centerx, panel_rect.bottom - 25))
        screen.blit(instr_surf, instr_rect)

def draw_keyboard_panel():
    panel_rect = pygame.Rect(40, HEIGHT - 200, WIDTH - 80, 150)
    draw_panel(panel_rect, (0, 0, 0, 40), border_color=LIGHT_BLUE)

    # Draw Greek alphabet as on-screen keyboard
    margin_x = panel_rect.x + 25
    margin_y = panel_rect.y + 25
    spacing_x = 44
    spacing_y = 48
    letters_per_row = 12

    for i, letter in enumerate(GREEK_ALPHABET):
        row = i // letters_per_row
        col = i % letters_per_row
        x = margin_x + col * spacing_x
        y = margin_y + row * spacing_y

        rect = pygame.Rect(x, y, 36, 36)

        if letter in correct_letters:
            bg = GREEN
            fg = WHITE
        elif letter in wrong_letters:
            bg = RED
            fg = WHITE
        else:
            bg = MID_BLUE
            fg = WHITE

        pygame.draw.rect(screen, bg, rect, border_radius=10)
        pygame.draw.rect(screen, WHITE, rect, width=1, border_radius=10)

        txt = keyboard_font.render(letter, True, fg)
        txt_rect = txt.get_rect(center=rect.center)
        screen.blit(txt, txt_rect)

def draw_game_over_panel():
    if not game_over:
        return

    panel_rect = pygame.Rect(WIDTH // 2 - 260, HEIGHT // 2 - 80, 520, 170)
    bg_color = (0, 0, 0, 80)
    draw_panel(panel_rect, bg_color, border_color=WHITE)

    if player_won:
        msg = "ΚΕΡΔΙΣΕΣ! 🎉"
        color = GREEN
    else:
        msg = "ΕΧΑΣΕΣ!"
        color = RED

    msg_surf = info_font.render(msg, True, color)
    msg_rect = msg_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 40))
    screen.blit(msg_surf, msg_rect)

    # Show correct word
    word_text = f"Η λέξη ήταν: {word}"
    word_surf = info_font.render(word_text, True, WHITE)
    word_rect = word_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 80))
    screen.blit(word_surf, word_rect)

    restart_text = "Πάτα ENTER για να ξαναπαίξεις με καινούρια λέξη."
    restart_surf = small_font.render(restart_text, True, LIGHT_BLUE)
    restart_rect = restart_surf.get_rect(center=(panel_rect.centerx, panel_rect.y + 120))
    screen.blit(restart_surf, restart_rect)

# ------------------ MAIN LOOP ------------------
running = True
while running:
    clock.tick(FPS)

    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

        if event.type == pygame.KEYDOWN:
            if game_over:
                if event.key == pygame.K_RETURN:
                    word, category, correct_letters, wrong_letters, wrong_guesses, game_over, player_won = reset_game()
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
                else:
                    wrong_letters.add(letter)
                    wrong_guesses += 1
                    if wrong_guesses >= MAX_WRONG:
                        game_over = True
                        player_won = False

    # ---------- DRAW ----------
    draw_sky_background()
    draw_title_bar()

    # Left: gallows
    draw_status_panel()
    draw_hangman(base_x=180, base_y=430, wrong=wrong_guesses)

    # Center/right: word + keyboard
    draw_word_panel()
    draw_keyboard_panel()
    draw_game_over_panel()

    pygame.display.flip()

pygame.quit()
sys.exit()
