const { execSync } = require('child_process');

module.exports = () => {
	const info = execSync(`upower -i $(upower -e | grep bat)`, { shell: true }).toString();

	const percent = info.match(/percentage:\s*([^%]+%)/i);
	const time = info.match(/time\s*to\s*empty:\s*([\d\.]+\s*\w+)/i);
	const state = info.match(/state:\s*(\w+)/i);

	const p = percent?.[1]?.trim();
	const t = time?.[1]?.trim() || 'N/A';
	const s = state?.[1]?.trim();

	const lines = [
		`Percent: ${p}`,
		`State: ${s}`,
		`Time to empty: ${t}`,
	];

	return lines.join('\n');
};
