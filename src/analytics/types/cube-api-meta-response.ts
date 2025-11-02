export type CubeApiMetaResponse = {
  cubes: CubeData[];
};

export type CubeData = {
  name: string;
  type: 'cube' | 'view';
  title: string;
  isVisible: boolean;
  public: boolean;
  measures: MemberData[];
  dimensions: MemberData[];
  meta: {
    default_date_dimension?: string;
  };
};

export type MemberData = {
  name: string;
  title: string;
  type: string;
  shortTitle: string;
  public: boolean;
  meta?: Record<string, unknown>;
};
