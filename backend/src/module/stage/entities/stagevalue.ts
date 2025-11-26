import e from 'express';
import { Roles, RoleValues } from 'src/module/users/entities/user.entity';

const getRoleKey = function (role: string): string {
  return Object.keys(RoleValues).find((key) => RoleValues[key] === role);
};

export interface StageValue {
  order: number;
  name: string;
  label: {
    fr: string;
  };
  allowed?: string[];
}

export interface StageValues {
  SECRETARY: StageValue;
  COMITY: StageValue;
  DIRECTION: StageValue;
  MINISTRY: StageValue;
}

export const STAGEVALUES: StageValues = {
  SECRETARY: {
    order: 1,
    name: 'SECRETARY',
    label: {
      fr: 'Secrétaire',
    },
    allowed: [getRoleKey(RoleValues.SECRETARY)],
  },
  COMITY: {
    order: 2,
    name: 'COMITY',
    label: {
      fr: 'Comité technique',
    },
    allowed: [getRoleKey(RoleValues.COMITY)],
  },
  DIRECTION: {
    order: 3,
    name: 'DIRECTION',
    label: {
      fr: 'Directeur',
    },
    allowed: [getRoleKey(RoleValues.DIRECTION)],
  },
  MINISTRY: {
    order: 4,
    name: 'MINISTRY',
    label: {
      fr: 'Ministre',
    },
    allowed: [getRoleKey(RoleValues.MINISTRY)],
  },
};

export const getMaxStageOrder = function (): number {
  return Math.max(...Object.values(STAGEVALUES).map((stage) => stage.order));
};

export const getNextStage = function (currentStage: StageValue): StageValue {
  const nextStage = Object.values(STAGEVALUES).find(
    (stage) => stage.order === currentStage.order + 1,
  );
  if (nextStage) {
    return nextStage;
  } else {
    return STAGEVALUES.SECRETARY;
  }
};
