import type { Dictionary } from "@/locales";
import common from "./common";
import home from "./home";
import contact from "./contact";
import work from "./work";
import circles from "./circles";
import modus from "./modus";

const nl: Dictionary = { common, home, contact, work, projects: { circles, modus } };
export default nl;
