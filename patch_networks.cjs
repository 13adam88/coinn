const fs = require('fs');
let code = fs.readFileSync('src/components/TransferDashboard.tsx', 'utf8');

const replacement = `<SelectItem value="137" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Polygon Network
                </SelectItem>
                <SelectItem value="42161" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Arbitrum One
                </SelectItem>
                <SelectItem value="10" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Optimism Mainnet
                </SelectItem>
                <SelectItem value="8453" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Base L2
                </SelectItem>
                <SelectItem value="56" className="hover:bg-slate-800 font-medium cursor-pointer">
                  BSC - Binance Chain
                </SelectItem>
                <SelectItem value="1" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Ethereum Mainnet
                </SelectItem>`;

code = code.replace(/<SelectItem value="137".*?Ethereum Mainnet\s*<\/SelectItem>/s, replacement);

fs.writeFileSync('src/components/TransferDashboard.tsx', code);
