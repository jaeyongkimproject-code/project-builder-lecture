-- Supabase Normalized Schema for Resume Data (with created_at and updated_at)

-- 1. 기본 이력서 정보 (Resume Header / Profile)
create table if not exists resumes (
    id serial primary key,
    title varchar(255) not null,
    tagline varchar(255),
    description text,
    name varchar(100) not null,
    birth varchar(50),
    phone varchar(50),
    email varchar(100),
    address varchar(255),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. 학력 및 병역 사항 (Education & Military)
create table if not exists resume_educations (
    id serial primary key,
    resume_id int references resumes(id) on delete cascade,
    category varchar(100), -- '학력' 또는 '병역' 등
    content text not null,
    display_order int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. 보유 기술 (Tech Stack - 카테고리별 추가/삭제 용이)
create table if not exists resume_tech_stacks (
    id serial primary key,
    resume_id int references resumes(id) on delete cascade,
    category_name varchar(100) not null, -- 예: 'Back-End', 'Front-End', '형상관리'
    tech_items text not null, -- 예: 'TIBCO BW, Java, JSP, Spring'
    display_order int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. 주요 수행 프로젝트 (Projects - 개별 추가/삭제 및 상세 관리)
create table if not exists resume_projects (
    id serial primary key,
    resume_id int references resumes(id) on delete cascade,
    project_name varchar(255) not null,
    period varchar(100),
    members varchar(50),
    tasks text[], -- 담당 업무 배열
    display_order int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. 자기소개서 요약 (Cover Letter)
create table if not exists resume_cover_letters (
    id serial primary key,
    resume_id int references resumes(id) on delete cascade,
    section_title varchar(100) not null, -- 예: '지원동기', '직무역량', '성격 장단점'
    content text not null,
    display_order int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);


-- ==========================================
-- 자동 수정일(updated_at) 갱신 함수 및 트리거 설정
-- ==========================================
create or replace function update_updated_at_column()
returns trigger as $$
begin
    new.updated_at = timezone('utc'::text, now());
    return new;
end;
$$ language plpgsql;

-- 각 테이블별 트리거 적용
drop trigger if exists update_resumes_modtime on resumes;
create trigger update_resumes_modtime before update on resumes for each row execute function update_updated_at_column();

drop trigger if exists update_resume_educations_modtime on resume_educations;
create trigger update_resume_educations_modtime before update on resume_educations for each row execute function update_updated_at_column();

drop trigger if exists update_resume_tech_stacks_modtime on resume_tech_stacks;
create trigger update_resume_tech_stacks_modtime before update on resume_tech_stacks for each row execute function update_updated_at_column();

drop trigger if exists update_resume_projects_modtime on resume_projects;
create trigger update_resume_projects_modtime before update on resume_projects for each row execute function update_updated_at_column();

drop trigger if exists update_resume_cover_letters_modtime on resume_cover_letters;
create trigger update_resume_cover_letters_modtime before update on resume_cover_letters for each row execute function update_updated_at_column();


-- ==========================================
-- 샘플 데이터 삽입 (Sample Data Injection)
-- ==========================================

-- 1. 기본 프로필 삽입
insert into resumes (id, title, tagline, description, name, birth, phone, email, address)
values (
    1,
    '반복 업무 자동화와 효율성을 극대화하는 엔지니어 김재용입니다.',
    'RPA Designer & Backend Engineer',
    'EAI 시스템 연계 및 RPA 자동화 개발 경험을 바탕으로 시스템 간 데이터 통합과 업무 프로세스 효율화를 수행합니다.',
    '김재용',
    '1994.02.17 (30세)',
    '010-4662-6492',
    'jae-yong@naver.com',
    '경기도 부천시'
) on conflict (id) do update set title = excluded.title;

-- 2. 학력 및 병역 삽입
insert into resume_educations (resume_id, category, content, display_order) values
(1, '학력사항', '목원대학교 컴퓨터공학부 졸업 (학점 3.93/4.5)', 1),
(1, '병역사항', '군필 (운전병 복무, 2014.01 ~ 2015.10)', 2);

-- 3. 기술 스택 삽입
insert into resume_tech_stacks (resume_id, category_name, tech_items, display_order) values
(1, 'Back-End', 'TIBCO BW, Java, JSP, Spring, 리눅스 Shell', 1),
(1, 'Front-End', 'JavaScript, DOM/CSS', 2),
(1, '형상관리', 'Git', 3);

-- 4. 프로젝트 삽입
insert into resume_projects (resume_id, project_name, period, members, tasks, display_order) values
(1, '현대백화점 차세대카드 EAI 시스템 연결 개발', '2022.12 ~ 2023.12', '5명', 
 ARRAY['대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발', 'EIMS 등록/배포 인터페이스 개발', 'SSL 인증서 발급 및 리눅스 배포 Shell 작성'], 1);

-- 5. 자기소개서 삽입
insert into resume_cover_letters (resume_id, section_title, content, display_order) values
(1, '지원동기', 'RPA를 통한 반복 업무 자동화 및 생산성 극대화 도구 학습 및 도전', 1),
(1, '직무역량', 'EAI 프로젝트를 통한 타 시스템 간 통합 및 자동화 성공 경험', 2),
(1, '성격 장단점', '높은 책임감으로 TIBCO 솔루션을 번역기로 극복하여 데드라인 엄수', 3);
