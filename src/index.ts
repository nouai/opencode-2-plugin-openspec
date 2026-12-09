import { Plugin } from "@opencode/plugin";
import { registerOpenSpecAgent } from "./config";
import { isOpenSpecProject } from "./utils/detection";

export default Plugin.define({
  id: "opencode-2-plugin-openspec",
  async setup(ctx) {
    if (!(await isOpenSpecProject({ directory: ctx.location.directory }))) {
      return;
    }

    await ctx.agent.transform((editor) => {
      registerOpenSpecAgent(editor);
    });
  },
});
