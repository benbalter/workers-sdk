import { createCLIParser, globalFlags } from "./index";
import type { Command, Metadata, NamedArgDefinitions } from "./core/types";

/**
 * A command, namespace, or alias returned by `experimental_getWranglerCommands()`.
 *
 * Handler internals (`handler`, `validateArgs`, `behaviour`) are left out on purpose:
 * they reference the Cloudflare SDK, which is bundled and not installed with Wrangler.
 */
export type WranglerCommandDefinition =
	| {
			type: "command";
			command: Command;
			metadata: Metadata;
			args?: NamedArgDefinitions;
			positionalArgs?: Array<string>;
	  }
	| { type: "namespace"; command: Command; metadata: Metadata }
	| {
			type: "alias";
			command: Command;
			aliasOf: Command;
			metadata?: Partial<Metadata>;
	  };

export type WranglerCommandTreeNode = {
	definition?: WranglerCommandDefinition;
	subtree: Map<string, WranglerCommandTreeNode>;
};

/**
 * EXPERIMENTAL: Get all registered Wrangler commands for documentation generation.
 * This API is experimental and may change without notice.
 *
 * @returns An object containing the command tree structure and global flags
 */
export function experimental_getWranglerCommands(): {
	registry: WranglerCommandTreeNode;
	globalFlags: typeof globalFlags;
} {
	const { registry } = createCLIParser([]);
	return { registry: registry.getDefinitionTreeRoot(), globalFlags };
}
