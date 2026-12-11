import { tick } from 'svelte';
import { test } from '../../test';

export default test({
	compileOptions: { dev: true },
	async test({ assert, target, warnings }) {
		await tick();
		const [button] = target.querySelectorAll('button');
		const [output] = target.querySelectorAll('output');
		assert.htmlEqual(output.innerHTML, '0');
		button.click();
		await tick();
		assert.htmlEqual(output.innerHTML, '2');
		assert.deepEqual(warnings, []);
	}
});
