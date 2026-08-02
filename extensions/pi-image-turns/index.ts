import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { ImageTurnsRegister } from "../../src/feature/tool/image_turns.ts";

export default function Register(pi: ExtensionAPI): void {
	ImageTurnsRegister(pi);
}
