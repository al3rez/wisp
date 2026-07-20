/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const root = resolve(import.meta.dirname, '../..');
const source = join(root, 'resources', 'linux', 'wisp.png');
const iconset = join(root, '.build', 'wisp.iconset');
const output = join(root, 'resources', 'darwin', 'wisp.icns');

const sizes = [
	['icon_16x16.png', 16],
	['icon_16x16@2x.png', 32],
	['icon_32x32.png', 32],
	['icon_32x32@2x.png', 64],
	['icon_128x128.png', 128],
	['icon_128x128@2x.png', 256],
	['icon_256x256.png', 256],
	['icon_256x256@2x.png', 512],
	['icon_512x512.png', 512],
	['icon_512x512@2x.png', 1024],
];

function run(command: string, args: string[]): Promise<void> {
	return new Promise((resolvePromise, reject) => {
		const child = spawn(command, args, { stdio: 'inherit' });
		child.once('error', reject);
		child.once('exit', code => code === 0 ? resolvePromise() : reject(new Error(`${command} exited with code ${code}`)));
	});
}

await rm(iconset, { recursive: true, force: true });
await mkdir(iconset, { recursive: true });
await mkdir(dirname(output), { recursive: true });

for (const [name, size] of sizes) {
	await run('sips', ['-z', String(size), String(size), source, '--out', join(iconset, name)]);
}

await run('iconutil', ['-c', 'icns', iconset, '-o', output]);
console.log(`Created ${output}`);
