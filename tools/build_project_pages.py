#!/usr/bin/env python3
"""Generate restyled project detail pages from the existing portfolio content."""

from pathlib import Path
from html import escape

ROOT = Path(__file__).resolve().parents[1]

PROJECTS = [
    {
        "file": "BamboChopper.html",
        "title": "Bamboo Chopper",
        "kicker": "App Details",
        "category": "Mobile Media",
        "date": "2025",
        "paragraphs": [
            "Bamboo Chopper is a mobile application that presents a game that requires the player to drag and touch the screen to cut the bamboo."
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/QM6bZ5wD1xg?si=RVZNfw3kcO2x7oJ0", "title": "Bamboo Chopper"}
        ],
    },
    {
        "file": "KaolaEAT.html",
        "title": "KaolaEAT",
        "kicker": "Animation Details",
        "category": "UIUX",
        "date": "2025",
        "paragraphs": [
            "An app for people with special dietary needs.",
            "Role: UIUX Designer, Video Editor.",
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/KndL-6-yqfg?si=erT7MRNR_QdBDX_F", "title": "KaolaEAT"}
        ],
    },
    {
        "file": "AnimationFlyingSquirrelAboveTheCloud.html",
        "title": "Flying Squirrel Above The Cloud",
        "kicker": "Animation Details",
        "category": "Animation",
        "date": "2025",
        "paragraphs": [
            "The story of a flying squirrel exploring a world above the clouds.",
            "Role: Animator, 3D Modeler, Video Editor, Sound Effect.",
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/1bCoYbbFFnE?si=37uZyhzML07Ycy9L", "title": "Flying Squirrel Above The Cloud"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/DaFtG_VPLWA?si=bhI8prJGN_YOHS4P", "title": "Flying Squirrel Above The Cloud"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/-G_BlzI7dWA?si=lqrEf-3W1sLc7Q7r", "title": "Flying Squirrel Above The Cloud"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/t4OfNuQsuSI?si=ScTcCaPepoOjLUVU", "title": "Flying Squirrel Above The Cloud"},
        ],
    },
    {
        "file": "InstallationAnimation.html",
        "title": "Installation Rookie Santa",
        "kicker": "Animation Details",
        "category": "Animation",
        "date": "2024",
        "paragraphs": [
            "The group project is inspired by the dungeon game. That the idea is to bring that style to real life.",
            "Role: After Effect Editor",
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/uH9F2_y1wz0?si=IjS1KdhlXkH4DdHA", "title": "Installation Rookie Santa animation"}
        ],
    },
    {
        "file": "Installation.html",
        "title": "Installation Rookie Santa",
        "kicker": "Installation Details",
        "category": "Installation",
        "date": "2024",
        "paragraphs": [
            "Among all children’s childhood, they believed that Christmas Santa is real. Rookie Santa is an interactive installation game where players assume the role of Santa Claus, who must grant a child’s Christmas wishes. The installation combines a virtual video game and a puzzle-solving game room. The player would finish the virtual video game then proceed to the game room. The player would have to accomplish three tasks when they arrive at the game room: delivering the gift, placing the books back on the bookshelf and finishing the child’s homework.",
            "Role: Unity Game Designer and programmer. Circut",
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/iN6J1FhsmDg?si=tY2nXKB4IGgm6I3F", "title": "Installation Rookie Santa"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/0sSLxBLLcSo?si=lmrYowbJTTsY_NoO", "title": "Installation Rookie Santa"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/b-xN5vjW2r4?si=J3up2dhfGhVysvgv", "title": "Installation Rookie Santa"},
            {"type": "image", "src": "assets/img/Installation/installation_01.png", "alt": "Installation Rookie Santa"},
            {"type": "image", "src": "assets/img/Installation/installation_02.png", "alt": "Installation Rookie Santa"},
            {"type": "image", "src": "assets/img/Installation/installation_03.png", "alt": "Installation Rookie Santa"},
        ],
    },
    {
        "file": "GameBlockBuilder.html",
        "title": "Block Builder",
        "kicker": "Game Details",
        "category": "Mobile Game",
        "date": "2022",
        "paragraphs": [
            "This is a 3D building game. The player can build their game map in this game."
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/UHwAKoyX3sE?si=5-H8Ughn0cocFRho", "title": "Block Builder"}
        ],
    },
    {
        "file": "GameIncursion.html",
        "title": "Incursion",
        "kicker": "Game Details",
        "category": "Mobile Game",
        "date": "2022",
        "paragraphs": [
            "This is a 3D tower defend game."
        ],
        "media": [
            {"type": "image", "src": "assets/img/GameIncursion/enemy_crab.png", "alt": "Incursion enemy crab"},
            {"type": "image", "src": "assets/img/GameIncursion/enemy_infantry.png", "alt": "Incursion enemy infantry"},
            {"type": "image", "src": "assets/img/GameIncursion/enemy_small_speedy.png", "alt": "Incursion speedy enemy"},
            {"type": "image", "src": "assets/img/GameIncursion/NewGun01.png", "alt": "Incursion gun 01"},
            {"type": "image", "src": "assets/img/GameIncursion/NewGUN02blend.png", "alt": "Incursion gun 02"},
            {"type": "image", "src": "assets/img/GameIncursion/NewGUN03_blend.png", "alt": "Incursion gun 03"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/VqvEajjWLaI?si=FY4GdhHqUtOPt3HJ", "title": "Incursion"},
        ],
    },
    {
        "file": "GameAssetWeapon.html",
        "title": "Crystal Weapon",
        "kicker": "Game Asset Details",
        "category": "Game Asset",
        "date": "2021",
        "paragraphs": [
            "The game weapon asset."
        ],
        "media": [
            {"type": "image", "src": "assets/img/GameAsset/Blade.png", "alt": "Crystal Weapon blade"},
            {"type": "image", "src": "assets/img/GameAsset/Trident.png", "alt": "Crystal Weapon trident"},
            {"type": "image", "src": "assets/img/GameAsset/Hammer.png", "alt": "Crystal Weapon hammer"},
            {"type": "image", "src": "assets/img/GameAsset/Sword.png", "alt": "Crystal Weapon sword"},
            {"type": "image", "src": "assets/img/GameAsset/Prototype-Scythe-War.png", "alt": "Crystal Weapon scythe"},
        ],
    },
    {
        "file": "GameEscape.html",
        "title": "Escape",
        "kicker": "Game Details",
        "category": "Mobile Game",
        "date": "2020",
        "paragraphs": [
            "This is a 3D runner game. The player escape from the monsters in the froest."
        ],
        "media": [
            {"type": "image", "src": "assets/img/GameEscape/Map.png", "alt": "Escape map"},
            {"type": "image", "src": "assets/img/GameEscape/Map2.png", "alt": "Escape map"},
            {"type": "image", "src": "assets/img/GameEscape/Map3.png", "alt": "Escape gameplay"},
        ],
    },
    {
        "file": "GameRush.html",
        "title": "Rush",
        "kicker": "Game Details",
        "category": "Mobile Game",
        "date": "2021",
        "paragraphs": [
            "This is a 3D failing game in all direction. The player drag the object aviod the collision."
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/yikY7YrD5wY?si=hxjL8x3HuKAcEcL9", "title": "Rush"}
        ],
    },
    {
        "file": "InstallationBoatle.html",
        "title": "Boatle",
        "kicker": "Installation Details",
        "category": "Installation Art",
        "date": "2024",
        "paragraphs": [
            "Boatle is a real-life turret defense game that demonstrates the scenario of an individual reaction to a big community around the world in person. Boatle aims to explore the boundary of individual space in social space."
        ],
        "media": [
            {"type": "image", "src": "assets/img/InstallationBoatle/Concept Image 3.png", "alt": "Boatle concept"},
            {"type": "image", "src": "assets/img/InstallationBoatle/Concept Image 4.png", "alt": "Boatle concept"},
            {"type": "image", "src": "assets/img/InstallationBoatle/Map1.png", "alt": "Boatle map"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/JvxiiYDdMBE?si=MNPaMbm8tNLAmvZ9", "title": "Boatle"},
        ],
    },
    {
        "file": "BoardGameBuildingABuilding.html",
        "title": "Building A Building",
        "kicker": "Board Game Details",
        "category": "Board Game",
        "date": "2024",
        "paragraphs": [
            "This is a competitive board game. The goal is to be the first player to build a building with 10 blocks. This main idea is about balancing their actions between building blocks and hindering other players.",
            "Role: Game Design, Graphic Design and 3D Animation",
        ],
        "media": [
            {"type": "image", "src": "assets/img/BoardGameBuildingABuilding/Building A Building_photos 1.jpeg", "alt": "Building A Building"},
            {"type": "image", "src": "assets/img/BoardGameBuildingABuilding/Building A Building_photos 2.jpeg", "alt": "Building A Building"},
            {"type": "image", "src": "assets/img/BoardGameBuildingABuilding/Building A Building_photos 3.jpeg", "alt": "Building A Building"},
            {"type": "image", "src": "assets/img/BoardGameBuildingABuilding/Building A Building_photos 5.jpeg", "alt": "Building A Building"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/dSVrb9opTno?si=oKsLfVdkaqbgJJ7j", "title": "Building A Building"},
        ],
    },
    {
        "file": "AnimationRolling.html",
        "title": "Rolling",
        "kicker": "Animation Details",
        "category": "Animation",
        "date": "2023",
        "paragraphs": [
            "The story of 2 rock creature in a planet full of stone."
        ],
        "media": [
            {"type": "image", "src": "assets/img/AnimationRolling/1.png", "alt": "Animation Rolling"},
            {"type": "youtube", "src": "https://www.youtube.com/embed/G0v8BLqbxYY?si=jFIwBd5b5NeE43_A", "title": "Rolling"},
        ],
    },
    {
        "file": "GameMicroWorld.html",
        "title": "Mircoworld",
        "kicker": "Game Details",
        "category": "Mobile Game",
        "date": "2021",
        "paragraphs": [
            "This is a 3D third person pve game. The player controls the cells to eat other bateria to gain power."
        ],
        "media": [
            {"type": "youtube", "src": "https://www.youtube.com/embed/Podk9h87XNY?si=ZliVPPwaxCVdCcfQ", "title": "Mircoworld"}
        ],
    },
]


def media_html(item):
    if item["type"] == "youtube":
        return (
            f'<figure class="slide"><iframe src="{escape(item["src"])}" '
            f'title="{escape(item["title"])}" allow="accelerometer; autoplay; clipboard-write; '
            f'encrypted-media; gyroscope; picture-in-picture; web-share" '
            f'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></figure>'
        )
    src = escape(item["src"].replace(" ", "%20"))
    return f'<figure class="slide"><img src="{src}" alt="{escape(item["alt"])}"></figure>'


def page(project, prev_project, next_project):
    paragraphs = "\n".join(f"          <p>{escape(p)}</p>" for p in project["paragraphs"])
    slides = "\n".join("            " + media_html(item) for item in project["media"])
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(project["title"])} — Lam Kin Kwan</title>
  <meta name="description" content="{escape(project["title"])} by Lam Kin Kwan.">
  <link rel="icon" href="assets/img/EnemiesDataBaseSOIcon.png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@300;400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="hud">
    <a class="brand" href="index.html">
      <span class="brand-mark">LKK</span>
      <span class="brand-sub">Playable archive</span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="nav" id="site-nav" aria-label="Primary">
      <a href="index.html">Home</a>
      <a href="index.html#about">About</a>
      <a href="index.html#resume">Resume</a>
      <a href="index.html#portfolio" aria-current="page">Work</a>
    </nav>
  </header>

  <main id="main">
    <header class="page-hero">
      <p class="crumb"><a href="index.html">Home</a> / <a href="index.html#portfolio">Work</a> / {escape(project["kicker"])}</p>
      <p class="kicker">{escape(project["category"])} · {escape(project["date"])}</p>
      <h1>{escape(project["title"])}</h1>
    </header>

    <section class="project-layout">
      <div class="stage" data-gallery>
        <div class="slides">
{slides}
        </div>
        <div class="stage-bar">
          <button type="button" data-prev>Prev</button>
          <span data-count>1 / {len(project["media"])}</span>
          <button type="button" data-next>Next</button>
        </div>
      </div>
      <aside class="brief panel">
        <h3>Project information</h3>
        <ul class="info-list">
          <li><span>Category</span> {escape(project["category"])}</li>
          <li><span>Project date</span> {escape(project["date"])}</li>
        </ul>
        <div class="portfolio-description">
          <h2>{escape(project["title"])}</h2>
{paragraphs}
        </div>
        <p><a class="btn btn-ghost" href="index.html#portfolio">Back to work</a></p>
      </aside>
    </section>

    <nav class="next-work" aria-label="More works">
      <a href="{escape(prev_project["file"])}">← {escape(prev_project["title"])}</a>
      <a href="{escape(next_project["file"])}">{escape(next_project["title"])} →</a>
    </nav>
  </main>

  <footer class="site-footer">
    <span>Lam Kin Kwan</span>
    <span>Game Designer &amp; Game Developer</span>
  </footer>
  <script src="assets/js/site.js"></script>
</body>
</html>
"""


def leftover(title, body):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)} — Lam Kin Kwan</title>
  <link rel="icon" href="assets/img/EnemiesDataBaseSOIcon.png">
  <link rel="stylesheet" href="assets/css/site.css">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@300;400;500;600&family=Syne:wght@700;800&display=swap" rel="stylesheet">
</head>
<body>
  <header class="hud">
    <a class="brand" href="index.html">
      <span class="brand-mark">LKK</span>
      <span class="brand-sub">Playable archive</span>
    </a>
    <nav class="nav" id="site-nav">
      <a href="index.html">Home</a>
      <a href="index.html#portfolio">Work</a>
    </nav>
  </header>
  <main class="section">
    <div class="section-head">
      <h2>{escape(title)}</h2>
    </div>
    <p class="lede">{body}</p>
    <p><a class="btn btn-primary" href="index.html#portfolio">Back to work</a></p>
  </main>
  <footer class="site-footer">
    <span>Lam Kin Kwan</span>
    <span>Game Designer &amp; Game Developer</span>
  </footer>
</body>
</html>
"""


def main():
    for index, project in enumerate(PROJECTS):
        prev_project = PROJECTS[index - 1]
        next_project = PROJECTS[(index + 1) % len(PROJECTS)]
        (ROOT / project["file"]).write_text(page(project, prev_project, next_project), encoding="utf-8")

    (ROOT / "inner-page.html").write_text(
        leftover("Inner Page", "This leftover template page now points back to the work archive."),
        encoding="utf-8",
    )
    (ROOT / "portfolio-details.html").write_text(
        leftover("Portfolio Details", "Open a project from the work archive to see its media and notes."),
        encoding="utf-8",
    )
    print(f"Wrote {len(PROJECTS)} project pages")


if __name__ == "__main__":
    main()
