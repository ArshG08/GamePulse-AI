from config import DATA_DIR

from generators.player_generator import (
    PlayerGenerator
)

from generators.device_generator import (
    DeviceGenerator
)

from generators.social_generator import (
    SocialGenerator
)

from generators.patch_generator import (
    PatchGenerator
)
from generators.session_generator import (
    SessionGenerator
)
from generators.match_generator import (
    MatchGenerator
)


def main():

    print(
        "\n=== Arena Nexus Simulator ===\n"
    )

    # ------------------------
    # PLAYERS
    # ------------------------

    player_generator = (
        PlayerGenerator()
    )

    players_df = (
        player_generator.export_players(
            DATA_DIR / "players.csv"
        )
    )

    # ------------------------
    # DEVICES
    # ------------------------

    device_generator = (
        DeviceGenerator(
            players_df
        )
    )

    device_generator.export(
        DATA_DIR / "devices.csv"
    )

    # ------------------------
    # SOCIAL
    # ------------------------

    social_generator = (
        SocialGenerator(
            players_df
        )
    )

    social_generator.export(
        DATA_DIR / "social.csv"
    )

    # ------------------------
    # SESSIONS
    # ------------------------
    session_generator = SessionGenerator(
    players_df
)

    sessions_df = session_generator.export(
    DATA_DIR / "sessions.csv"
    )
    # ------------------------
    # MATCHES
    # ------------------------

    match_generator = (
        MatchGenerator(
            players_df,
            sessions_df
        )
    )

    match_generator.export(
    DATA_DIR / "matches.csv"
)   

    # ------------------------
    # PATCHES
    # ------------------------

    patch_generator = (
        PatchGenerator()
    )

    patch_generator.export(
        DATA_DIR / "patches.csv"
    )

    print(
        "\nSimulation Complete\n"
    )

    


if __name__ == "__main__":
    main()