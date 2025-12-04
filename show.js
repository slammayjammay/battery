#!/bin/node

const { execSync } = require('child_process');
const read = require('./read.js');

execSync(`kdialog --icon=battery-050 --passivepopup '${read()}' 3`, { shell: true });
