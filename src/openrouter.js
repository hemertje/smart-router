"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function () { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function () { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw t[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenRouterClient = void 0;
var https = require("https");
var OpenRouterClient = /** @class */ (function () {
    function OpenRouterClient(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://openrouter.ai/api/v1';
    }
    OpenRouterClient.prototype.httpsRequest = function (method, path, body, extraHeaders) {
        var _this = this;
        return new Promise(function (resolve, reject) {
            var data = body ? JSON.stringify(body) : undefined;
            var options = {
                hostname: 'openrouter.ai',
                port: 443,
                path: path,
                method: method,
                headers: {
                    'Authorization': "Bearer ".concat(_this.apiKey),
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'https://github.com/hemertje/HECO',
                    'X-Title': 'Smart Router Extension'
                }
            };
            if (data) {
                options.headers['Content-Length'] = Buffer.byteLength(data);
            }
            if (extraHeaders) {
                Object.assign(options.headers, extraHeaders);
            }
            var req = https.request(options, function (res) {
                var raw = '';
                res.on('data', function (chunk) { return raw += chunk; });
                res.on('end', function () {
                    try {
                        var parsed = JSON.parse(raw);
                        if (res.statusCode && res.statusCode >= 400) {
                            reject(new Error((parsed === null || parsed === void 0 ? void 0 : parsed.error) ? parsed.error.message : "HTTP ".concat(res.statusCode)));
                        }
                        else {
                            resolve(parsed);
                        }
                    }
                    catch (_a) {
                        resolve(raw);
                    }
                });
            });
            req.on('error', reject);
            req.setTimeout(30000, function () { return req.destroy(new Error('Request timeout')); });
            if (data) {
                req.write(data);
            }
            req.end();
        });
    };
    OpenRouterClient.prototype.complete = function (model, messages, options) {
        if (options === void 0) { options = {}; }
        return __awaiter(this, void 0, void 0, function () {
            var result, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.httpsRequest('POST', '/api/v1/chat/completions', {
                            model: model,
                            messages: messages,
                            max_tokens: options.max_tokens || 4096,
                            temperature: options.temperature || 0.7,
                            stream: options.stream || false
                        })];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result];
                    case 2:
                        error_1 = _a.sent();
                        throw new Error("OpenRouter API error: ".concat(error_1.message));
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OpenRouterClient.prototype.listModels = function () {
        return __awaiter(this, void 0, void 0, function () {
            var result, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.httpsRequest('GET', '/api/v1/models')];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, (result === null || result === void 0 ? void 0 : result.data) || []].map(function (m) { return m.id; });
                    case 2:
                        error_2 = _a.sent();
                        console.error('List models error:', error_2.message);
                        return [2 /*return*/, []];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OpenRouterClient.prototype.getModelInfo = function (model) {
        return __awaiter(this, void 0, void 0, function () {
            var result, models, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.httpsRequest('GET', '/api/v1/models')];
                    case 1:
                        result = _a.sent();
                        models = (result === null || result === void 0 ? void 0 : result.data) || [];
                        return [2 /*return*/, models.find(function (m) { return m.id === model; }) || null];
                    case 2:
                        error_3 = _a.sent();
                        console.error('Model info error:', error_3.message);
                        return [2 /*return*/, null];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OpenRouterClient.prototype.calculateCost = function (model, tokens) {
        // Rough cost calculation based on model pricing
        // These are approximate costs per 1M tokens
        var pricing = {
            'xiaomi/mimo-v2-flash': 0,
            'swe-1.5': 0,
            'deepseek/deepseek-coder-v3': 0.14,
            'minimax/minimax-m2.5': 0.15,
            'qwen/qwen3.5-397b-a17b': 0.36,
            'qwen/qwen3.5-plus-02-15': 0.24,
            'anthropic/claude-opus-4-6': 15
        };
        var rate = pricing[model] || 1; // Default $1/1M tokens
        return (tokens / 1000000) * rate;
    };
    return OpenRouterClient;
}());
exports.OpenRouterClient = OpenRouterClient;
