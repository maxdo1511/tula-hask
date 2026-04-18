export enum DISCType {
  D = 'D',
  I = 'I',
  S = 'S',
  C = 'C',
  DI = 'DI',
  DC = 'DC',
  IS = 'IS',
  IC = 'IC',
  SI = 'SI',
  SC = 'SC',
}

export enum BelbinRole {
  SHAPER = 'SHAPER',
  IMPLEMENTER = 'IMPLEMENTER',
  COMPLETER_FINISHER = 'COMPLETER_FINISHER',
  COORDINATOR = 'COORDINATOR',
  TEAMWORKER = 'TEAMWORKER',
  RESOURCE_INVESTIGATOR = 'RESOURCE_INVESTIGATOR',
  PLANT = 'PLANT',
  MONITOR_EVALUATOR = 'MONITOR_EVALUATOR',
  SPECIALIST = 'SPECIALIST',
}

export enum Generation {
  GEN_Z = 'GEN_Z',
  MILLENNIAL = 'MILLENNIAL',
  GEN_X = 'GEN_X',
  BOOMER = 'BOOMER',
}

export enum MotivationType {
  HIGH_ACHIEVER = 'HIGH_ACHIEVER',
  COLLABORATOR = 'COLLABORATOR',
  INNOVATOR = 'INNOVATOR',
  STABILITY_SEEKER = 'STABILITY_SEEKER',
  GROWTH_ORIENTED = 'GROWTH_ORIENTED',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface Profile {
  id: string;
  name: string;
  discDominance: number;
  discInfluence: number;
  discSteadiness: number;
  discConscientiousness: number;
  discPrimaryType: DISCType;
  primaryBelbinRole: BelbinRole;
  secondaryBelbinRole?: BelbinRole;
  motivationType: MotivationType;
  autonomyScore: number;
  achievementScore: number;
  affiliationScore: number;
  recognitionScore: number;
  generation: Generation;
  birthYear: number;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  managerId: string;
  managerName: string;
  balanceScore: number;
  members?: TeamMember[];
  memberCount: number;
}

export interface TeamMember {
  id: string;
  profile: Profile;
  roleInTeam?: string;
}

export interface Recommendation {
  id: string;
  teamId: string;
  type: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  confidenceScore: number;
  status: string;
  actionItems: string[];
  suggestedProfile?: any;
}
