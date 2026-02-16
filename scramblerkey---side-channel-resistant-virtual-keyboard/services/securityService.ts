
import { EntropyScore } from '../types';

export interface KeyDefinition {
  id: string; // Unique ID for the slot
  defaultChar: string;
  span: number;
  type: 'alpha' | 'number' | 'symbol' | 'modifier' | 'special' | 'function';
}

class SecurityService {
  private currentMapping: Map<string, string> = new Map();
  private allSlotIds: string[] = [];

  // Standard QWERTY Layout Grid
  private readonly ROWS: KeyDefinition[][] = [
    [
      {id:'esc', defaultChar:'Esc', span:2, type:'special'}, {id:'f1', defaultChar:'F1', span:2, type:'function'}, {id:'f2', defaultChar:'F2', span:2, type:'function'}, 
      {id:'f3', defaultChar:'F3', span:2, type:'function'}, {id:'f4', defaultChar:'F4', span:2, type:'function'}, {id:'f5', defaultChar:'F5', span:2, type:'function'}, 
      {id:'f6', defaultChar:'F6', span:2, type:'function'}, {id:'f7', defaultChar:'F7', span:2, type:'function'}, {id:'f8', defaultChar:'F8', span:2, type:'function'}, 
      {id:'f9', defaultChar:'F9', span:2, type:'function'}, {id:'f10', defaultChar:'F10', span:2, type:'function'}, {id:'f11', defaultChar:'F11', span:2, type:'function'}, 
      {id:'f12', defaultChar:'F12', span:2, type:'function'}, {id:'del', defaultChar:'Del', span:2, type:'special'}
    ],
    [
      {id:'tilde', defaultChar:'`', span:2, type:'symbol'}, {id:'1', defaultChar:'1', span:2, type:'number'}, {id:'2', defaultChar:'2', span:2, type:'number'}, 
      {id:'3', defaultChar:'3', span:2, type:'number'}, {id:'4', defaultChar:'4', span:2, type:'number'}, {id:'5', defaultChar:'5', span:2, type:'number'}, 
      {id:'6', defaultChar:'6', span:2, type:'number'}, {id:'7', defaultChar:'7', span:2, type:'number'}, {id:'8', defaultChar:'8', span:2, type:'number'}, 
      {id:'9', defaultChar:'9', span:2, type:'number'}, {id:'0', defaultChar:'0', span:2, type:'number'}, {id:'minus', defaultChar:'-', span:2, type:'symbol'}, 
      {id:'plus', defaultChar:'=', span:2, type:'symbol'}, {id:'bksp', defaultChar:'BKSP', span:4, type:'special'}
    ],
    [
      {id:'tab', defaultChar:'Tab', span:3, type:'modifier'}, {id:'q', defaultChar:'Q', span:2, type:'alpha'}, {id:'w', defaultChar:'W', span:2, type:'alpha'}, 
      {id:'e', defaultChar:'E', span:2, type:'alpha'}, {id:'r', defaultChar:'R', span:2, type:'alpha'}, {id:'t', defaultChar:'T', span:2, type:'alpha'}, 
      {id:'y', defaultChar:'Y', span:2, type:'alpha'}, {id:'u', defaultChar:'U', span:2, type:'alpha'}, {id:'i', defaultChar:'I', span:2, type:'alpha'}, 
      {id:'o', defaultChar:'O', span:2, type:'alpha'}, {id:'p', defaultChar:'P', span:2, type:'alpha'}, {id:'obrack', defaultChar:'[', span:2, type:'symbol'}, 
      {id:'cbrack', defaultChar:']', span:2, type:'symbol'}, {id:'slash', defaultChar:'\\', span:3, type:'symbol'}
    ],
    [
      {id:'caps', defaultChar:'Caps', span:4, type:'modifier'}, {id:'a', defaultChar:'A', span:2, type:'alpha'}, {id:'s', defaultChar:'S', span:2, type:'alpha'}, 
      {id:'d', defaultChar:'D', span:2, type:'alpha'}, {id:'f', defaultChar:'F', span:2, type:'alpha'}, {id:'g', defaultChar:'G', span:2, type:'alpha'}, 
      {id:'h', defaultChar:'H', span:2, type:'alpha'}, {id:'j', defaultChar:'J', span:2, type:'alpha'}, {id:'k', defaultChar:'K', span:2, type:'alpha'}, 
      {id:'l', defaultChar:'L', span:2, type:'alpha'}, {id:'semi', defaultChar:';', span:2, type:'symbol'}, {id:'quote', defaultChar:"'", span:2, type:'symbol'}, 
      {id:'enter', defaultChar:'ENTER', span:4, type:'special'}
    ],
    [
      {id:'lshift', defaultChar:'SHIFT', span:5, type:'modifier'}, {id:'z', defaultChar:'Z', span:2, type:'alpha'}, {id:'x', defaultChar:'X', span:2, type:'alpha'}, 
      {id:'c', defaultChar:'C', span:2, type:'alpha'}, {id:'v', defaultChar:'V', span:2, type:'alpha'}, {id:'b', defaultChar:'B', span:2, type:'alpha'}, 
      {id:'n', defaultChar:'N', span:2, type:'alpha'}, {id:'m', defaultChar:'M', span:2, type:'alpha'}, {id:'comma', defaultChar:',', span:2, type:'symbol'}, 
      {id:'dot', defaultChar:'.', span:2, type:'symbol'}, {id:'fslash', defaultChar:'/', span:2, type:'symbol'}, {id:'rshift', defaultChar:'SHIFT', span:5, type:'modifier'}
    ],
    [
      {id:'ctrl', defaultChar:'Ctrl', span:4, type:'modifier'}, {id:'win', defaultChar:'Win', span:4, type:'modifier'}, {id:'alt', defaultChar:'Alt', span:4, type:'modifier'}, 
      {id:'space', defaultChar:'SPACE', span:10, type:'special'}, {id:'ralt', defaultChar:'Alt', span:4, type:'modifier'}, {id:'rmenu', defaultChar:'Menu', span:4, type:'modifier'}
    ]
  ];

  constructor() {
    this.allSlotIds = this.ROWS.flat().map(k => k.id);
    this.resetMapping();
  }

  private resetMapping() {
    this.currentMapping.clear();
    this.ROWS.flat().forEach(k => {
      this.currentMapping.set(k.id, k.defaultChar);
    });
  }

  private shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  public getFullLayout() {
    return this.ROWS;
  }

  /**
   * Shuffles only Alphas and Numbers. All other keys remain static.
   */
  public performShuffle() {
    const flatKeys = this.ROWS.flat();
    
    // Extract only characters to be shuffled
    const alphas = flatKeys.filter(k => k.type === 'alpha').map(k => k.defaultChar);
    const numbers = flatKeys.filter(k => k.type === 'number').map(k => k.defaultChar);

    const shuffledAlphas = this.shuffle(alphas);
    const shuffledNumbers = this.shuffle(numbers);

    let alphaIdx = 0;
    let numberIdx = 0;

    flatKeys.forEach(k => {
      if (k.type === 'alpha') {
        this.currentMapping.set(k.id, shuffledAlphas[alphaIdx++]);
      } else if (k.type === 'number') {
        this.currentMapping.set(k.id, shuffledNumbers[numberIdx++]);
      } else {
        // Modifiers, symbols, etc stay the same
        this.currentMapping.set(k.id, k.defaultChar);
      }
    });
  }

  public getChar(slotId: string, mode: 'VULNERABLE' | 'PROTECTED'): string {
    if (mode === 'VULNERABLE') {
      return this.ROWS.flat().find(k => k.id === slotId)?.defaultChar || '';
    }
    return this.currentMapping.get(slotId) || '';
  }

  public calculateEntropy(password: string, mode: 'VULNERABLE' | 'PROTECTED'): EntropyScore {
    const length = password.length;
    if (length === 0) return { score: 0, label: 'NONE' };
    let score = Math.min(length * 12 + (mode === 'PROTECTED' ? 50 : 0), 100);
    return { 
      score, 
      label: score > 85 ? 'REVOLUTIONARY' : score > 60 ? 'ADVANCED' : 'BASELINE' 
    };
  }
}

export const securityService = new SecurityService();
