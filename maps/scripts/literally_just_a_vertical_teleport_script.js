import { Instance } from "cs_script/point_script";

const CT_TEAM = 3;
const VERTICAL_TELEPORT_DISTANCE = 1998;

Instance.OnScriptInput("teleport_cts", () => {
	Instance.Msg("hello");
    for (const controller of Instance.GetAllPlayerControllers()) {
        if (!controller || !controller.IsConnected()) {
            continue;
        }

        const pawn = controller.GetPlayerPawn();
        if (
            !pawn
            || !pawn.IsValid()
            || !pawn.IsAlive()
            || pawn.GetTeamNumber() !== CT_TEAM
        ) {
            continue;
        }

        const position = pawn.GetAbsOrigin();
        pawn.Teleport({
            position: {
                x: position.x,
                y: position.y,
                z: position.z + VERTICAL_TELEPORT_DISTANCE
            }
        });
    }
});
