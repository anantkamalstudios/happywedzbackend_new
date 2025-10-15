--
-- PostgreSQL database dump
--

\restrict COHQjIpCoRxLIFoe6KmMLupaJcZLAbBeYDlUn6XixzjizeEkDGfui5weJFJC6ib

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: enum_Admins_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Admins_role" AS ENUM (
    'admin'
);


ALTER TYPE public."enum_Admins_role" OWNER TO postgres;

--
-- Name: enum_Admins_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Admins_status" AS ENUM (
    'active',
    'banned'
);


ALTER TYPE public."enum_Admins_status" OWNER TO postgres;

--
-- Name: enum_Blogs_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Blogs_status" AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public."enum_Blogs_status" OWNER TO postgres;

--
-- Name: enum_Blogs_type; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Blogs_type" AS ENUM (
    'hero',
    'post'
);


ALTER TYPE public."enum_Blogs_type" OWNER TO postgres;

--
-- Name: enum_Bookings_bookingStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Bookings_bookingStatus" AS ENUM (
    'confirmed',
    'cancelled'
);


ALTER TYPE public."enum_Bookings_bookingStatus" OWNER TO postgres;

--
-- Name: enum_Bookings_paymentStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Bookings_paymentStatus" AS ENUM (
    'pending',
    'paid'
);


ALTER TYPE public."enum_Bookings_paymentStatus" OWNER TO postgres;

--
-- Name: enum_Dummy2s_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Dummy2s_status" AS ENUM (
    'active',
    'inactive'
);


ALTER TYPE public."enum_Dummy2s_status" OWNER TO postgres;

--
-- Name: enum_RequestPricings_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_RequestPricings_status" AS ENUM (
    'pending',
    'replied',
    'accepted',
    'plan_selected',
    'paid',
    'booked',
    'declined'
);


ALTER TYPE public."enum_RequestPricings_status" OWNER TO postgres;

--
-- Name: enum_RequestReplies_type; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_RequestReplies_type" AS ENUM (
    'message',
    'quotation'
);


ALTER TYPE public."enum_RequestReplies_type" OWNER TO postgres;

--
-- Name: enum_Users_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Users_role" AS ENUM (
    'user',
    'vendor',
    'admin',
    'superadmin'
);


ALTER TYPE public."enum_Users_role" OWNER TO postgres;

--
-- Name: enum_Vendors_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Vendors_status" AS ENUM (
    'pending',
    'approved',
    'rejected',
    'on-hold'
);


ALTER TYPE public."enum_Vendors_status" OWNER TO postgres;

--
-- Name: enum_demo_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_demo_status AS ENUM (
    'pending',
    'accepted',
    'rejected'
);


ALTER TYPE public.enum_demo_status OWNER TO postgres;

--
-- Name: enum_guest_list_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_guest_list_status AS ENUM (
    'Attending',
    'Pending',
    'Declined'
);


ALTER TYPE public.enum_guest_list_status OWNER TO postgres;

--
-- Name: enum_guest_list_type; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_guest_list_type AS ENUM (
    'Adults',
    'Children'
);


ALTER TYPE public.enum_guest_list_type OWNER TO postgres;

--
-- Name: enum_payments_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_payments_status AS ENUM (
    'created',
    'success',
    'failed'
);


ALTER TYPE public.enum_payments_status OWNER TO postgres;

--
-- Name: enum_quotations_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_quotations_status AS ENUM (
    'sent',
    'replied',
    'accepted',
    'rejected'
);


ALTER TYPE public.enum_quotations_status OWNER TO postgres;

--
-- Name: enum_realWeddingsblogs_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_realWeddingsblogs_status" AS ENUM (
    'Draft',
    'Pending Approval',
    'Published',
    'Rejected'
);


ALTER TYPE public."enum_realWeddingsblogs_status" OWNER TO postgres;

--
-- Name: enum_real_weddings_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_real_weddings_status AS ENUM (
    'Draft',
    'Pending Approval',
    'Published',
    'Rejected'
);


ALTER TYPE public.enum_real_weddings_status OWNER TO postgres;

--
-- Name: enum_request_pricings_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_request_pricings_status AS ENUM (
    'pending',
    'replied',
    'accepted',
    'plan_selected',
    'paid',
    'booked',
    'declined'
);


ALTER TYPE public.enum_request_pricings_status OWNER TO postgres;

--
-- Name: enum_sub_venues_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_sub_venues_status AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public.enum_sub_venues_status OWNER TO postgres;

--
-- Name: enum_users_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_users_role AS ENUM (
    'user',
    'vendor',
    'admin',
    'superadmin'
);


ALTER TYPE public.enum_users_role OWNER TO postgres;

--
-- Name: enum_users_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_users_status AS ENUM (
    'active',
    'pending',
    'banned'
);


ALTER TYPE public.enum_users_status OWNER TO postgres;

--
-- Name: enum_vendor_categories_section; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_vendor_categories_section AS ENUM (
    'hero',
    'vendors'
);


ALTER TYPE public.enum_vendor_categories_section OWNER TO postgres;

--
-- Name: enum_vendors_categories_section; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_vendors_categories_section AS ENUM (
    'hero',
    'vendors'
);


ALTER TYPE public.enum_vendors_categories_section OWNER TO postgres;

--
-- Name: enum_venues_categories_section; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.enum_venues_categories_section AS ENUM (
    'hero',
    'venues'
);


ALTER TYPE public.enum_venues_categories_section OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Admins; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Admins" (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    otp character varying(255),
    "otpExpire" timestamp with time zone,
    "googleId" character varying(255),
    role public."enum_Admins_role" DEFAULT 'admin'::public."enum_Admins_role" NOT NULL,
    status public."enum_Admins_status" DEFAULT 'active'::public."enum_Admins_status" NOT NULL
);


ALTER TABLE public."Admins" OWNER TO postgres;

--
-- Name: Admins_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Admins_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Admins_id_seq" OWNER TO postgres;

--
-- Name: Admins_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Admins_id_seq" OWNED BY public."Admins".id;


--
-- Name: Blogs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Blogs" (
    id integer NOT NULL,
    type public."enum_Blogs_type" NOT NULL,
    "heroTitle" character varying(255),
    "heroSubtitle" character varying(255),
    "postTitle" character varying(255),
    "postCategory" character varying(255),
    "postDescription" text,
    "postTags" json,
    status public."enum_Blogs_status" DEFAULT 'draft'::public."enum_Blogs_status",
    images character varying(255),
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."Blogs" OWNER TO postgres;

--
-- Name: Blogs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Blogs_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Blogs_id_seq" OWNER TO postgres;

--
-- Name: Blogs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Blogs_id_seq" OWNED BY public."Blogs".id;


--
-- Name: Bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Bookings" (
    id integer NOT NULL,
    "requestId" integer,
    "userId" integer,
    "vendorId" integer,
    plan jsonb,
    "paymentStatus" public."enum_Bookings_paymentStatus" DEFAULT 'pending'::public."enum_Bookings_paymentStatus",
    "bookingStatus" public."enum_Bookings_bookingStatus" DEFAULT 'confirmed'::public."enum_Bookings_bookingStatus",
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."Bookings" OWNER TO postgres;

--
-- Name: Bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Bookings_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Bookings_id_seq" OWNER TO postgres;

--
-- Name: Bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Bookings_id_seq" OWNED BY public."Bookings".id;


--
-- Name: Checklists; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Checklists" (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    text character varying(255) NOT NULL,
    category character varying(255) NOT NULL,
    "startDate" timestamp with time zone,
    "dueDate" timestamp with time zone,
    status boolean DEFAULT false,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."Checklists" OWNER TO postgres;

--
-- Name: Checklists_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Checklists_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Checklists_id_seq" OWNER TO postgres;

--
-- Name: Checklists_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Checklists_id_seq" OWNED BY public."Checklists".id;


--
-- Name: Heroes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Heroes" (
    id uuid NOT NULL,
    title character varying(255) NOT NULL,
    image character varying(255) NOT NULL,
    "isDeleted" boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."Heroes" OWNER TO postgres;

--
-- Name: InspirationTeasers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."InspirationTeasers" (
    id integer NOT NULL,
    data json,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    title character varying(255),
    category character varying(255),
    "desc" character varying(255),
    image character varying(255),
    "isDeleted" boolean DEFAULT false NOT NULL
);


ALTER TABLE public."InspirationTeasers" OWNER TO postgres;

--
-- Name: InspirationTeasers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."InspirationTeasers_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."InspirationTeasers_id_seq" OWNER TO postgres;

--
-- Name: InspirationTeasers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."InspirationTeasers_id_seq" OWNED BY public."InspirationTeasers".id;


--
-- Name: Messages; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Messages" (
    id integer NOT NULL,
    "requestId" integer NOT NULL,
    "senderId" integer NOT NULL,
    "receiverId" integer NOT NULL,
    message text NOT NULL,
    read boolean DEFAULT false,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."Messages" OWNER TO postgres;

--
-- Name: Messages_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Messages_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Messages_id_seq" OWNER TO postgres;

--
-- Name: Messages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Messages_id_seq" OWNED BY public."Messages".id;


--
-- Name: Notifications; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Notifications" (
    id integer NOT NULL,
    "userId" integer,
    title character varying(255),
    message character varying(255),
    "isRead" boolean DEFAULT false,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."Notifications" OWNER TO postgres;

--
-- Name: Notifications_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Notifications_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Notifications_id_seq" OWNER TO postgres;

--
-- Name: Notifications_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Notifications_id_seq" OWNED BY public."Notifications".id;


--
-- Name: Payments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Payments" (
    id integer NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."Payments" OWNER TO postgres;

--
-- Name: Payments_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Payments_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Payments_id_seq" OWNER TO postgres;

--
-- Name: Payments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Payments_id_seq" OWNED BY public."Payments".id;


--
-- Name: PlanPerfectDay; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."PlanPerfectDay" (
    id integer NOT NULL,
    data json,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    title character varying(255),
    img character varying(255),
    "desc" character varying(255),
    "isDeleted" boolean DEFAULT false NOT NULL
);


ALTER TABLE public."PlanPerfectDay" OWNER TO postgres;

--
-- Name: PlanPerfectDay_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."PlanPerfectDay_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."PlanPerfectDay_id_seq" OWNER TO postgres;

--
-- Name: PlanPerfectDay_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."PlanPerfectDay_id_seq" OWNED BY public."PlanPerfectDay".id;


--
-- Name: RealWeddingPhotos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RealWeddingPhotos" (
    id integer NOT NULL,
    image character varying(255) NOT NULL,
    "isDeleted" boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."RealWeddingPhotos" OWNER TO postgres;

--
-- Name: RealWeddingPhotos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."RealWeddingPhotos_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."RealWeddingPhotos_id_seq" OWNER TO postgres;

--
-- Name: RealWeddingPhotos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."RealWeddingPhotos_id_seq" OWNED BY public."RealWeddingPhotos".id;


--
-- Name: RequestPricings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RequestPricings" (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    "vendorId" integer NOT NULL,
    "firstName" character varying(255) NOT NULL,
    "lastName" character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(255) NOT NULL,
    "eventDate" date,
    message text,
    status public."enum_RequestPricings_status" DEFAULT 'pending'::public."enum_RequestPricings_status",
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."RequestPricings" OWNER TO postgres;

--
-- Name: RequestPricings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."RequestPricings_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."RequestPricings_id_seq" OWNER TO postgres;

--
-- Name: RequestPricings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."RequestPricings_id_seq" OWNED BY public."RequestPricings".id;


--
-- Name: RequestReplies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."RequestReplies" (
    id integer NOT NULL,
    "requestId" integer,
    "senderId" integer,
    type public."enum_RequestReplies_type" DEFAULT 'message'::public."enum_RequestReplies_type",
    message text,
    quotation jsonb,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public."RequestReplies" OWNER TO postgres;

--
-- Name: RequestReplies_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."RequestReplies_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."RequestReplies_id_seq" OWNER TO postgres;

--
-- Name: RequestReplies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."RequestReplies_id_seq" OWNED BY public."RequestReplies".id;


--
-- Name: SequelizeMeta; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."SequelizeMeta" (
    name character varying(255) NOT NULL
);


ALTER TABLE public."SequelizeMeta" OWNER TO postgres;

--
-- Name: SubVendors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."SubVendors" (
    id integer NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."SubVendors" OWNER TO postgres;

--
-- Name: SubVendors_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."SubVendors_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."SubVendors_id_seq" OWNER TO postgres;

--
-- Name: SubVendors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."SubVendors_id_seq" OWNED BY public."SubVendors".id;


--
-- Name: Users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Users" (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    phone character varying(255),
    "weddingVenue" character varying(255),
    country character varying(255),
    city character varying(255),
    "weddingDate" date,
    otp character varying(255),
    role public."enum_Users_role" DEFAULT 'user'::public."enum_Users_role" NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "googleId" character varying(255)
);


ALTER TABLE public."Users" OWNER TO postgres;

--
-- Name: Users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Users_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Users_id_seq" OWNER TO postgres;

--
-- Name: Users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Users_id_seq" OWNED BY public."Users".id;


--
-- Name: Vendors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Vendors" (
    id integer NOT NULL,
    "businessName" character varying(255) NOT NULL,
    "businessType" character varying(255) NOT NULL,
    description text NOT NULL,
    "firstName" character varying(255) NOT NULL,
    "lastName" character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(255),
    address character varying(255),
    city character varying(255),
    state character varying(255),
    zip character varying(255),
    services character varying(255)[],
    "priceRange" character varying(255),
    website character varying(255),
    username character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    otp character varying(255),
    "otpExpiresAt" timestamp with time zone,
    "resetPasswordToken" timestamp with time zone,
    "resetPasswordExpires" timestamp with time zone,
    "isVerified" boolean DEFAULT false,
    status character varying(255) DEFAULT 'pending'::character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "profileImage" character varying(255),
    "coverImage" character varying(255),
    rating double precision DEFAULT '0'::double precision NOT NULL,
    "approvedByAdminId" integer
);


ALTER TABLE public."Vendors" OWNER TO postgres;

--
-- Name: COLUMN "Vendors".otp; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors".otp IS 'One-Time Password for login verification';


--
-- Name: COLUMN "Vendors"."otpExpiresAt"; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors"."otpExpiresAt" IS 'Expiration timestamp for OTP';


--
-- Name: COLUMN "Vendors"."resetPasswordToken"; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors"."resetPasswordToken" IS 'Token used for password reset';


--
-- Name: COLUMN "Vendors"."resetPasswordExpires"; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors"."resetPasswordExpires" IS 'Expiration timestamp for reset token';


--
-- Name: COLUMN "Vendors"."isVerified"; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors"."isVerified" IS 'Flag if vendor account is verified';


--
-- Name: COLUMN "Vendors".status; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public."Vendors".status IS 'Vendor status: pending, approved, rejected, on-hold';


--
-- Name: Vendors_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Vendors_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Vendors_id_seq" OWNER TO postgres;

--
-- Name: Vendors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Vendors_id_seq" OWNED BY public."Vendors".id;


--
-- Name: Wishlist; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Wishlist" (
    id integer NOT NULL,
    user_id integer NOT NULL,
    sub_vendor_id integer NOT NULL,
    title character varying(100) NOT NULL,
    subtitle character varying(150),
    status character varying(30) DEFAULT 'Evaluating'::character varying,
    rating integer DEFAULT 0,
    pricing character varying(50),
    phone character varying(20),
    note character varying(255),
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL
);


ALTER TABLE public."Wishlist" OWNER TO postgres;

--
-- Name: Wishlist_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Wishlist_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Wishlist_id_seq" OWNER TO postgres;

--
-- Name: Wishlist_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Wishlist_id_seq" OWNED BY public."Wishlist".id;


--
-- Name: budgets; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.budgets (
    id integer NOT NULL,
    user_id integer NOT NULL,
    category character varying(100) NOT NULL,
    expense_name character varying(100) NOT NULL,
    estimated_cost numeric(12,2) DEFAULT 0,
    final_cost numeric(12,2) DEFAULT 0,
    paid numeric(12,2) DEFAULT 0,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.budgets OWNER TO postgres;

--
-- Name: budgets_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.budgets_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.budgets_id_seq OWNER TO postgres;

--
-- Name: budgets_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.budgets_id_seq OWNED BY public.budgets.id;


--
-- Name: checklists; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.checklists (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    text character varying(255) NOT NULL,
    category character varying(255),
    "startDate" timestamp with time zone,
    "dueDate" timestamp with time zone,
    status boolean DEFAULT false,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public.checklists OWNER TO postgres;

--
-- Name: checklists_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.checklists_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.checklists_id_seq OWNER TO postgres;

--
-- Name: checklists_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.checklists_id_seq OWNED BY public.checklists.id;


--
-- Name: einvite; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.einvite (
    id bigint NOT NULL,
    name text NOT NULL,
    card_type text DEFAULT 'Wedding E-Invitations'::text NOT NULL,
    thumbnail_url text,
    background_url text,
    label text NOT NULL,
    default_text text NOT NULL,
    x integer NOT NULL,
    y integer NOT NULL,
    font_size integer NOT NULL,
    color character varying(9) DEFAULT '#000000'::character varying NOT NULL,
    font_family text DEFAULT 'Arial'::text NOT NULL,
    "position" integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    deleted_at timestamp with time zone
);


ALTER TABLE public.einvite OWNER TO postgres;

--
-- Name: einvite_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.einvite_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.einvite_id_seq OWNER TO postgres;

--
-- Name: einvite_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.einvite_id_seq OWNED BY public.einvite.id;


--
-- Name: faqs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.faqs (
    id integer NOT NULL,
    data json,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    question character varying(255),
    answer text,
    "isDeleted" boolean DEFAULT false NOT NULL
);


ALTER TABLE public.faqs OWNER TO postgres;

--
-- Name: faqs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.faqs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.faqs_id_seq OWNER TO postgres;

--
-- Name: faqs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.faqs_id_seq OWNED BY public.faqs.id;


--
-- Name: guest_list; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.guest_list (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    "group" character varying(50) NOT NULL,
    status public.enum_guest_list_status DEFAULT 'Pending'::public.enum_guest_list_status NOT NULL,
    type public.enum_guest_list_type DEFAULT 'Adults'::public.enum_guest_list_type NOT NULL,
    menu character varying(50) DEFAULT 'Regular'::character varying NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.guest_list OWNER TO postgres;

--
-- Name: guest_list_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.guest_list_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.guest_list_id_seq OWNER TO postgres;

--
-- Name: guest_list_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.guest_list_id_seq OWNED BY public.guest_list.id;


--
-- Name: hero_sections; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.hero_sections (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    subtitle character varying(255),
    image character varying(255),
    navbar_id integer NOT NULL,
    is_deleted boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.hero_sections OWNER TO postgres;

--
-- Name: hero_sections_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.hero_sections_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hero_sections_id_seq OWNER TO postgres;

--
-- Name: hero_sections_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.hero_sections_id_seq OWNED BY public.hero_sections.id;


--
-- Name: heroes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.heroes (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    sub_title character varying(255),
    description text,
    image character varying(255),
    cta_text character varying(255),
    cta_link character varying(255),
    data jsonb,
    "isDeleted" boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.heroes OWNER TO postgres;

--
-- Name: heroes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.heroes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.heroes_id_seq OWNER TO postgres;

--
-- Name: heroes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.heroes_id_seq OWNED BY public.heroes.id;


--
-- Name: messages; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.messages (
    id integer NOT NULL,
    "requestId" integer NOT NULL,
    "senderId" integer NOT NULL,
    "receiverId" integer NOT NULL,
    message text NOT NULL,
    read boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.messages OWNER TO postgres;

--
-- Name: messages_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.messages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.messages_id_seq OWNER TO postgres;

--
-- Name: messages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.messages_id_seq OWNED BY public.messages.id;


--
-- Name: navbars; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.navbars (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    url character varying(255) NOT NULL,
    type character varying(255) NOT NULL,
    is_deleted boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.navbars OWNER TO postgres;

--
-- Name: navbars_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.navbars_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.navbars_id_seq OWNER TO postgres;

--
-- Name: navbars_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.navbars_id_seq OWNED BY public.navbars.id;


--
-- Name: notifications; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.notifications (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    title character varying(255),
    message text,
    read boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL,
    type character varying(255) DEFAULT 'info'::character varying NOT NULL,
    payload json
);


ALTER TABLE public.notifications OWNER TO postgres;

--
-- Name: notifications_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.notifications_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.notifications_id_seq OWNER TO postgres;

--
-- Name: notifications_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.notifications_id_seq OWNED BY public.notifications.id;


--
-- Name: payments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.payments (
    id integer NOT NULL,
    "leadId" integer NOT NULL,
    "userId" integer NOT NULL,
    "vendorId" integer NOT NULL,
    amount integer NOT NULL,
    status public.enum_payments_status DEFAULT 'created'::public.enum_payments_status,
    "razorpayOrderId" character varying(255),
    "razorpayPaymentId" character varying(255),
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.payments OWNER TO postgres;

--
-- Name: payments_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.payments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payments_id_seq OWNER TO postgres;

--
-- Name: payments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.payments_id_seq OWNED BY public.payments.id;


--
-- Name: popular_venues; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.popular_venues (
    id integer NOT NULL,
    data json,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    title character varying(255),
    image character varying(255),
    city character varying(255),
    "isDeleted" boolean DEFAULT false NOT NULL
);


ALTER TABLE public.popular_venues OWNER TO postgres;

--
-- Name: popular_venues_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.popular_venues_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.popular_venues_id_seq OWNER TO postgres;

--
-- Name: popular_venues_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.popular_venues_id_seq OWNED BY public.popular_venues.id;


--
-- Name: realWeddingsblogs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."realWeddingsblogs" (
    id uuid NOT NULL,
    title character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    date date NOT NULL,
    city character varying(255),
    venues character varying(255)[],
    bride jsonb,
    groom jsonb,
    story text,
    events jsonb,
    vendors jsonb,
    gallery jsonb,
    highlights jsonb,
    credits jsonb,
    status public."enum_realWeddingsblogs_status" DEFAULT 'Draft'::public."enum_realWeddingsblogs_status",
    featured boolean DEFAULT false,
    images character varying(255)[],
    "createdBy" uuid NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public."realWeddingsblogs" OWNER TO postgres;

--
-- Name: real_weddings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.real_weddings (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    title character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    date date,
    city character varying(255),
    venues jsonb,
    bride jsonb,
    groom jsonb,
    story text,
    events jsonb,
    vendors jsonb,
    gallery jsonb,
    highlights jsonb,
    credits jsonb,
    featured boolean DEFAULT false,
    status public.enum_real_weddings_status DEFAULT 'Draft'::public.enum_real_weddings_status,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.real_weddings OWNER TO postgres;

--
-- Name: real_weddings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.real_weddings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.real_weddings_id_seq OWNER TO postgres;

--
-- Name: real_weddings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.real_weddings_id_seq OWNED BY public.real_weddings.id;


--
-- Name: request_pricings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.request_pricings (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    "vendorId" integer NOT NULL,
    "firstName" character varying(255) NOT NULL,
    "lastName" character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(255) NOT NULL,
    "eventDate" date,
    message text,
    status public.enum_request_pricings_status DEFAULT 'pending'::public.enum_request_pricings_status,
    "createdAt" timestamp with time zone,
    "updatedAt" timestamp with time zone
);


ALTER TABLE public.request_pricings OWNER TO postgres;

--
-- Name: request_pricings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.request_pricings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.request_pricings_id_seq OWNER TO postgres;

--
-- Name: request_pricings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.request_pricings_id_seq OWNED BY public.request_pricings.id;


--
-- Name: reset_passwords; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reset_passwords (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    "resetPasswordToken" character varying(255) NOT NULL,
    "resetPasswordExpires" timestamp with time zone NOT NULL,
    "isUsed" boolean DEFAULT false,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.reset_passwords OWNER TO postgres;

--
-- Name: reset_passwords_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reset_passwords_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reset_passwords_id_seq OWNER TO postgres;

--
-- Name: reset_passwords_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reset_passwords_id_seq OWNED BY public.reset_passwords.id;


--
-- Name: seating_plan; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.seating_plan (
    id integer NOT NULL,
    guest_id integer NOT NULL,
    table_number integer,
    seat_number integer,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.seating_plan OWNER TO postgres;

--
-- Name: seating_plan_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.seating_plan_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.seating_plan_id_seq OWNER TO postgres;

--
-- Name: seating_plan_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.seating_plan_id_seq OWNED BY public.seating_plan.id;


--
-- Name: sub_vendors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sub_vendors (
    id integer NOT NULL,
    category_id integer,
    status character varying(255) DEFAULT 'draft'::character varying NOT NULL,
    vendor_type character varying(255) DEFAULT 'vendor'::character varying NOT NULL,
    name character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    tagline character varying(255),
    subtitle character varying(255),
    description text,
    email character varying(255),
    rating numeric(2,1),
    reviews_count integer DEFAULT 0,
    badges jsonb DEFAULT '{}'::jsonb,
    media jsonb DEFAULT '{}'::jsonb,
    contact jsonb DEFAULT '{}'::jsonb,
    location jsonb DEFAULT '{}'::jsonb,
    starting_price numeric(12,2),
    price_unit character varying(255),
    price_range jsonb DEFAULT '{}'::jsonb,
    currency character varying(255) DEFAULT 'INR'::character varying,
    deals jsonb DEFAULT '[]'::jsonb,
    packages jsonb DEFAULT '[]'::jsonb,
    capacity_min integer,
    capacity_max integer,
    rooms integer,
    car_parking integer,
    hall_types_note text,
    indoor_outdoor character varying(255),
    alcohol_policy character varying(255),
    dj_policy character varying(255),
    catering_policy character varying(255),
    deco_policy character varying(255),
    timing_open time without time zone,
    timing_close time without time zone,
    timing_last_entry time without time zone,
    cancellation_policy text,
    refund_policy text,
    payment_terms jsonb DEFAULT '{}'::jsonb,
    tnc text,
    blackout_dates timestamp with time zone[] DEFAULT ARRAY[]::timestamp with time zone[],
    available_slots jsonb DEFAULT '[]'::jsonb,
    primary_cta character varying(255) DEFAULT 'enquire'::character varying,
    cta_phone character varying(255),
    cta_url character varying(255),
    auto_reply text,
    is_featured boolean DEFAULT false,
    within_24hr_available boolean DEFAULT false,
    is_feature_available boolean DEFAULT false,
    sort_weight integer DEFAULT 0,
    tags character varying(255)[] DEFAULT (ARRAY[]::character varying[])::character varying(255)[],
    owner_id character varying(255),
    notes text,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    vendors_category_id integer,
    vendor_user_id integer
);


ALTER TABLE public.sub_vendors OWNER TO postgres;

--
-- Name: sub_vendors_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sub_vendors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sub_vendors_id_seq OWNER TO postgres;

--
-- Name: sub_vendors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sub_vendors_id_seq OWNED BY public.sub_vendors.id;


--
-- Name: sub_venues; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sub_venues (
    id integer NOT NULL,
    venues_category_id integer,
    status character varying(255) DEFAULT 'draft'::character varying NOT NULL,
    venue_type character varying(255) DEFAULT 'venue'::character varying NOT NULL,
    name character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    tagline character varying(255) NOT NULL,
    subtitle character varying(255) NOT NULL,
    description text NOT NULL,
    rating numeric(2,1) NOT NULL,
    reviews_count integer DEFAULT 0 NOT NULL,
    badges jsonb DEFAULT '{}'::jsonb NOT NULL,
    media jsonb DEFAULT '{}'::jsonb NOT NULL,
    contact jsonb DEFAULT '{}'::jsonb NOT NULL,
    location jsonb DEFAULT '{}'::jsonb NOT NULL,
    starting_price numeric(12,2) NOT NULL,
    price_unit character varying(255) NOT NULL,
    price_range jsonb DEFAULT '{}'::jsonb NOT NULL,
    currency character varying(255) DEFAULT 'INR'::character varying NOT NULL,
    deals jsonb DEFAULT '[]'::jsonb NOT NULL,
    packages jsonb DEFAULT '[]'::jsonb NOT NULL,
    capacity_min integer NOT NULL,
    capacity_max integer NOT NULL,
    rooms integer NOT NULL,
    car_parking integer NOT NULL,
    hall_types_note text NOT NULL,
    indoor_outdoor character varying(255) NOT NULL,
    alcohol_policy character varying(255) NOT NULL,
    dj_policy character varying(255) NOT NULL,
    catering_policy character varying(255) NOT NULL,
    deco_policy character varying(255) NOT NULL,
    timing_open time without time zone NOT NULL,
    timing_close time without time zone NOT NULL,
    timing_last_entry time without time zone NOT NULL,
    cancellation_policy text NOT NULL,
    refund_policy text NOT NULL,
    payment_terms jsonb DEFAULT '{}'::jsonb NOT NULL,
    tnc text NOT NULL,
    blackout_dates timestamp with time zone[] DEFAULT ARRAY[]::timestamp with time zone[] NOT NULL,
    available_slots jsonb DEFAULT '[]'::jsonb NOT NULL,
    primary_cta character varying(255) DEFAULT 'enquire'::character varying NOT NULL,
    cta_phone character varying(255) NOT NULL,
    cta_url character varying(255) NOT NULL,
    auto_reply text NOT NULL,
    is_featured boolean DEFAULT false NOT NULL,
    within_24hr_available boolean DEFAULT false NOT NULL,
    is_feature_available boolean DEFAULT false NOT NULL,
    sort_weight integer DEFAULT 0 NOT NULL,
    tags character varying(255)[] DEFAULT (ARRAY[]::character varying[])::character varying(255)[] NOT NULL,
    owner_id character varying(255) NOT NULL,
    notes text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    deleted_at timestamp with time zone
);


ALTER TABLE public.sub_venues OWNER TO postgres;

--
-- Name: sub_venues_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sub_venues_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sub_venues_id_seq OWNER TO postgres;

--
-- Name: sub_venues_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sub_venues_id_seq OWNED BY public.sub_venues.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255),
    phone character varying(255),
    role public.enum_users_role DEFAULT 'user'::public.enum_users_role,
    wedding_venue character varying(255),
    country character varying(255),
    city character varying(255),
    wedding_date date,
    google_id character varying(255),
    otp character varying(255),
    otp_expire timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    is_verified boolean DEFAULT false,
    status public.enum_users_status DEFAULT 'pending'::public.enum_users_status,
    profile_image character varying(255)
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: vendors_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vendors_categories (
    id integer NOT NULL,
    section public.enum_vendors_categories_section NOT NULL,
    image character varying(255),
    category character varying(255),
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.vendors_categories OWNER TO postgres;

--
-- Name: vendors_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.vendors_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.vendors_categories_id_seq OWNER TO postgres;

--
-- Name: vendors_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.vendors_categories_id_seq OWNED BY public.vendors_categories.id;


--
-- Name: venues_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.venues_categories (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    description text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    deleted_at timestamp with time zone
);


ALTER TABLE public.venues_categories OWNER TO postgres;

--
-- Name: venues_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.venues_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.venues_categories_id_seq OWNER TO postgres;

--
-- Name: venues_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.venues_categories_id_seq OWNED BY public.venues_categories.id;


--
-- Name: wishlist; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.wishlist (
    id integer NOT NULL,
    user_id integer NOT NULL,
    sub_vendor_id integer NOT NULL,
    title character varying(100) NOT NULL,
    subtitle character varying(150),
    status character varying(30) DEFAULT 'Evaluating'::character varying NOT NULL,
    rating integer DEFAULT 0,
    pricing character varying(50),
    phone character varying(20),
    note character varying(255),
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.wishlist OWNER TO postgres;

--
-- Name: wishlist_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.wishlist_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.wishlist_id_seq OWNER TO postgres;

--
-- Name: wishlist_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.wishlist_id_seq OWNED BY public.wishlist.id;


--
-- Name: Admins id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Admins" ALTER COLUMN id SET DEFAULT nextval('public."Admins_id_seq"'::regclass);


--
-- Name: Blogs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Blogs" ALTER COLUMN id SET DEFAULT nextval('public."Blogs_id_seq"'::regclass);


--
-- Name: Bookings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Bookings" ALTER COLUMN id SET DEFAULT nextval('public."Bookings_id_seq"'::regclass);


--
-- Name: Checklists id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Checklists" ALTER COLUMN id SET DEFAULT nextval('public."Checklists_id_seq"'::regclass);


--
-- Name: InspirationTeasers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."InspirationTeasers" ALTER COLUMN id SET DEFAULT nextval('public."InspirationTeasers_id_seq"'::regclass);


--
-- Name: Messages id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Messages" ALTER COLUMN id SET DEFAULT nextval('public."Messages_id_seq"'::regclass);


--
-- Name: Notifications id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notifications" ALTER COLUMN id SET DEFAULT nextval('public."Notifications_id_seq"'::regclass);


--
-- Name: Payments id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payments" ALTER COLUMN id SET DEFAULT nextval('public."Payments_id_seq"'::regclass);


--
-- Name: PlanPerfectDay id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PlanPerfectDay" ALTER COLUMN id SET DEFAULT nextval('public."PlanPerfectDay_id_seq"'::regclass);


--
-- Name: RealWeddingPhotos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RealWeddingPhotos" ALTER COLUMN id SET DEFAULT nextval('public."RealWeddingPhotos_id_seq"'::regclass);


--
-- Name: RequestPricings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequestPricings" ALTER COLUMN id SET DEFAULT nextval('public."RequestPricings_id_seq"'::regclass);


--
-- Name: RequestReplies id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequestReplies" ALTER COLUMN id SET DEFAULT nextval('public."RequestReplies_id_seq"'::regclass);


--
-- Name: SubVendors id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SubVendors" ALTER COLUMN id SET DEFAULT nextval('public."SubVendors_id_seq"'::regclass);


--
-- Name: Users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users" ALTER COLUMN id SET DEFAULT nextval('public."Users_id_seq"'::regclass);


--
-- Name: Vendors id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vendors" ALTER COLUMN id SET DEFAULT nextval('public."Vendors_id_seq"'::regclass);


--
-- Name: Wishlist id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Wishlist" ALTER COLUMN id SET DEFAULT nextval('public."Wishlist_id_seq"'::regclass);


--
-- Name: budgets id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budgets ALTER COLUMN id SET DEFAULT nextval('public.budgets_id_seq'::regclass);


--
-- Name: checklists id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.checklists ALTER COLUMN id SET DEFAULT nextval('public.checklists_id_seq'::regclass);


--
-- Name: einvite id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.einvite ALTER COLUMN id SET DEFAULT nextval('public.einvite_id_seq'::regclass);


--
-- Name: faqs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faqs ALTER COLUMN id SET DEFAULT nextval('public.faqs_id_seq'::regclass);


--
-- Name: guest_list id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.guest_list ALTER COLUMN id SET DEFAULT nextval('public.guest_list_id_seq'::regclass);


--
-- Name: hero_sections id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hero_sections ALTER COLUMN id SET DEFAULT nextval('public.hero_sections_id_seq'::regclass);


--
-- Name: heroes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.heroes ALTER COLUMN id SET DEFAULT nextval('public.heroes_id_seq'::regclass);


--
-- Name: messages id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.messages ALTER COLUMN id SET DEFAULT nextval('public.messages_id_seq'::regclass);


--
-- Name: navbars id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.navbars ALTER COLUMN id SET DEFAULT nextval('public.navbars_id_seq'::regclass);


--
-- Name: notifications id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notifications ALTER COLUMN id SET DEFAULT nextval('public.notifications_id_seq'::regclass);


--
-- Name: payments id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payments ALTER COLUMN id SET DEFAULT nextval('public.payments_id_seq'::regclass);


--
-- Name: popular_venues id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.popular_venues ALTER COLUMN id SET DEFAULT nextval('public.popular_venues_id_seq'::regclass);


--
-- Name: real_weddings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.real_weddings ALTER COLUMN id SET DEFAULT nextval('public.real_weddings_id_seq'::regclass);


--
-- Name: request_pricings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.request_pricings ALTER COLUMN id SET DEFAULT nextval('public.request_pricings_id_seq'::regclass);


--
-- Name: reset_passwords id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reset_passwords ALTER COLUMN id SET DEFAULT nextval('public.reset_passwords_id_seq'::regclass);


--
-- Name: seating_plan id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seating_plan ALTER COLUMN id SET DEFAULT nextval('public.seating_plan_id_seq'::regclass);


--
-- Name: sub_vendors id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_vendors ALTER COLUMN id SET DEFAULT nextval('public.sub_vendors_id_seq'::regclass);


--
-- Name: sub_venues id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_venues ALTER COLUMN id SET DEFAULT nextval('public.sub_venues_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Name: vendors_categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendors_categories ALTER COLUMN id SET DEFAULT nextval('public.vendors_categories_id_seq'::regclass);


--
-- Name: venues_categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venues_categories ALTER COLUMN id SET DEFAULT nextval('public.venues_categories_id_seq'::regclass);


--
-- Name: wishlist id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wishlist ALTER COLUMN id SET DEFAULT nextval('public.wishlist_id_seq'::regclass);


--
-- Data for Name: Admins; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Admins" (id, name, email, password, "createdAt", "updatedAt", otp, "otpExpire", "googleId", role, status) FROM stdin;
1	rutuja	mainpurpose007@gmail.com	$2b$10$ITXteETDsxB9JaCAJpZ4uun0j6OELdWe9lEgFa.g/.EGh5RLYhJF6	2025-09-09 18:23:42.025+05:30	2025-09-09 18:23:42.025+05:30	\N	\N	\N	admin	active
2	Super Ahjhdmin	gayatridbachhav@gmail.com	$2b$10$c2w7gmZ1HKGYSjfc/O.FNeKMK2XvrKe3hHiCshb1gPV1t2dhkxLnW	2025-09-09 19:06:40.968+05:30	2025-09-09 19:06:40.968+05:30	\N	\N	\N	admin	active
3	rutuja	gayatriuvidhayte@gmail.com	$2b$10$gjyMQGYKmwymJBupZrKPK.OPEyVHXr3DotdzPP3na2YE3VDtVK7Ie	2025-09-10 10:16:35.812+05:30	2025-09-10 10:16:35.812+05:30	\N	\N	\N	admin	active
4	rutuja	gayatriuvidhayte123@gmail.com	$2b$10$kIsOLO6xokN9eeMP.6fDjOS82WEGSR1GjDYr71fJ4pBvxgsnPS0q2	2025-09-10 10:18:20.425+05:30	2025-09-10 10:18:20.425+05:30	\N	\N	\N	admin	active
5	John Doe	admin@example.com	$2b$10$TUebEU/572F.ZEUN/BGNIOcU4osnLcT0cR3.JzzZVHC2xE.9TdK2e	2025-09-11 17:35:55.668+05:30	2025-09-11 17:35:55.668+05:30	\N	\N	\N	admin	active
\.


--
-- Data for Name: Blogs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Blogs" (id, type, "heroTitle", "heroSubtitle", "postTitle", "postCategory", "postDescription", "postTags", status, images, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Bookings" (id, "requestId", "userId", "vendorId", plan, "paymentStatus", "bookingStatus", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Checklists; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Checklists" (id, "userId", text, category, "startDate", "dueDate", status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Heroes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Heroes" (id, title, image, "isDeleted", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: InspirationTeasers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."InspirationTeasers" (id, data, "createdAt", "updatedAt", title, category, "desc", image, "isDeleted") FROM stdin;
\.


--
-- Data for Name: Messages; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Messages" (id, "requestId", "senderId", "receiverId", message, read, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Notifications; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Notifications" (id, "userId", title, message, "isRead", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Payments; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Payments" (id, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: PlanPerfectDay; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."PlanPerfectDay" (id, data, "createdAt", "updatedAt", title, img, "desc", "isDeleted") FROM stdin;
\.


--
-- Data for Name: RealWeddingPhotos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RealWeddingPhotos" (id, image, "isDeleted", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: RequestPricings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RequestPricings" (id, "userId", "vendorId", "firstName", "lastName", email, phone, "eventDate", message, status, "createdAt", "updatedAt") FROM stdin;
1	1	4	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-09 18:25:43.501+05:30	2025-09-09 18:25:43.501+05:30
2	1	4	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-09 18:58:11.943+05:30	2025-09-09 18:58:11.943+05:30
3	1	4	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-10 10:28:09.212+05:30	2025-09-10 10:28:09.212+05:30
4	1	4	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-10 10:47:11.583+05:30	2025-09-10 10:47:11.583+05:30
5	1	6	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-10 11:22:25.013+05:30	2025-09-10 11:22:25.013+05:30
6	1	6	rutuja	niphade	rutujaniphade15@gmail.com	9876553155	2025-09-25	Looking for pricing details for wedding hall.	pending	2025-09-10 12:04:57.602+05:30	2025-09-10 12:04:57.602+05:30
\.


--
-- Data for Name: RequestReplies; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."RequestReplies" (id, "requestId", "senderId", type, message, quotation, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: SequelizeMeta; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."SequelizeMeta" (name) FROM stdin;
20250821-create-vendor.js
20250822_create_homepage_tables.js
20250825-create-admin.js
20250828_create_heroes.js
20250903110806-create-reset-password.js
20250904080543-create-einvite.js
20250904100734-create-navbars.js
20250904105100-create-faqs.js
20250904111520-create-hero_sections.js
20250905045827-create-vendors_categories.js
20250905091845-create-sub_vendors.js
20250905095122-create-RequestPricing.js
20250907090623-create-Users.js
20250907121107-create-blog.js
20250909094207-create-quotations.js
20250909063038-create-Heroes.js
20250909064739-create-hero_sections.js
20250909073340-create-vendors_categories.js
20250909091145-create-demo.js
20250909094029-create-requestreplies.js
20250909102857-create-request-pricings.js
20250909103005-create-quotation.js
20250909105815-create-sub-venues.js
20250909111159-create-bookings.js
20250909111356-create-notifications.js
20250910053134-create-messages.js
20250910054629-create-messages.js
20250910055856-create-notifications.js
20250910061111-create-add-type-to-notifications.js
20250910061510-create-notifications.js
20250910065530-create-users.js
20250910070111-create-users.js
20250910090316-add-googleId-to-users.js
20250910090551-create-users.js
20250910091137-create-users.js
20250910092925-create-checklist.js
20250910102220-create-checklist.js
20250910115318-create-guest-list.js
20250910121716-create-seating-plan.js
20250910130353-create-budgets.js
20250911044526-create-budgets.js
20250911063304-add-vendorUserId-to-sub_vendors.js
20250911072320-add-user-fields.js
20250911073801-Vendors.js
20250911073903-add-admin-fields.js
20250911111659-add_profile_cover_to_vendors.js
20250911112234-add_vendor_extra_fields.js
20250911114321-add_profile_cover_to_vendorsupdate-admin-vendor-approval.js
20250911120358-add-role-to-admins.js
20250911120449-add-status-to-admins.js
20250911122112-full_wishlist_chat_notification.js
20250912044732-create-realWeddingsblogs.js
20250912052827-create-real-weddings.js
\.


--
-- Data for Name: SubVendors; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."SubVendors" (id, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Users" (id, name, email, password, phone, "weddingVenue", country, city, "weddingDate", otp, role, "createdAt", "updatedAt", "googleId") FROM stdin;
\.


--
-- Data for Name: Vendors; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Vendors" (id, "businessName", "businessType", description, "firstName", "lastName", email, phone, address, city, state, zip, services, "priceRange", website, username, password, otp, "otpExpiresAt", "resetPasswordToken", "resetPasswordExpires", "isVerified", status, "createdAt", "updatedAt", "profileImage", "coverImage", rating, "approvedByAdminId") FROM stdin;
1	HappyWedz Photography	Photographer	We capture your best moments.	gayatri	vidhate	phpdeveloperin2023@gmail.com	7499575067	123 MG Road	nashik	Maharashtra	400001	{"Wedding Photography","Candid Shots",Drone}	₹50,000 - ₹1,50,000	http://happywedz.com	rutujaniphader	$2b$10$VTC9gfIjVLomW9nM9O7CUupTnsR5y.VdtUvH6JcFLGh4gT2zJ8O9a	\N	\N	\N	\N	f	pending	2025-09-09 14:47:31.742+05:30	2025-09-09 14:47:31.742+05:30	\N	\N	0	\N
5	HappyWedz Photography	Photographer	We capture your best moments.	gayatri	vidhate	gayatridbachhav@gmail.com	74999572066	123 MG Road	nashik	Maharashtra	400001	{"Wedding Photography","Candid Shots",Drone}	₹50,000 - ₹1,50,000	http://happywedz.com	Gayatri123	$2b$10$t8MgpPZmrJWERpBKi3hOT.imUpPRJVtSRXA4CLX2WCriNm3FAE43q	\N	\N	\N	\N	f	pending	2025-09-09 19:04:23.599+05:30	2025-09-09 19:05:34.987+05:30	\N	\N	0	\N
7	HappyWedz Photography	Photographer	We capture your best moments.	gayatri	vidhate	gayatriuvidhate@gmail.com	74999572066	123 MG Road	nashik	Maharashtra	400001	{"Wedding Photography","Candid Shots",Drone}	₹50,000 - ₹1,50,000	http://happywedz.com	Gayatri1234	$2b$10$Q.H12cfqqHxwDyqOOPW2/.nsjQLkhVAuifYlTmgBBDw1HskhvRzJq	\N	\N	\N	\N	f	pending	2025-09-11 11:01:36.625+05:30	2025-09-11 11:01:36.625+05:30	\N	\N	0	\N
9	HappyWedz Photography	Photographer	We capture your best moments.	gayatri	vidhate	gayatriuvidhate123@gmail.com	74999572066	123 MG Road	nashik	Maharashtra	400001	{"Wedding Photography","Candid Shots",Drone}	₹50,000 - ₹1,50,000	http://happywedz.com	Gayatri12346	$2b$10$zVMc4ZLL56ANoQX9lJWRK.iJvF6zEQmdUGKxrUC35idoJj6a.uHHi	\N	\N	\N	\N	f	pending	2025-09-11 12:07:03.647+05:30	2025-09-11 12:07:03.647+05:30	\N	\N	0	\N
12	HappyWedz Photography	Photographer	We capture your best moments.	gayatri	vidhate	sample123@gmail.com	74999572066	123 MG Road	nashik	Maharashtra	400001	{"Wedding Photography","Candid Shots",Drone}	₹50,000 - ₹1,50,000	http://happywedz.com	Sample12346	$2b$10$MpOg/PLayWw1U8yyPRq2LuimetSAclKcr96a1Xo9Uj3nppY5r63Gq	\N	\N	\N	\N	f	pending	2025-09-11 12:37:44.971+05:30	2025-09-11 12:37:44.971+05:30	\N	\N	0	\N
13	Elegant Weddings	Wedding Planner	We provide premium wedding planning services.	Gayatri	Vidhate	vendor1@test.com	9876543210	123 Wedding Lane	Mumbai	Maharashtra	400001	{Catering,Photography,Decoration}	50,000-2,00,000	https://elegantweddings.com	elegantweddings	$2b$10$Za5zqkEQmRl66/k4XarsnOQC2zLgxOV6Vfq3YvOWJHYG35ZxeebWW	\N	\N	\N	\N	f	pending	2025-09-11 16:53:02.897+05:30	2025-09-11 16:53:02.897+05:30	https://example.com/profile.jpg	https://example.com/cover.jpg	0	\N
\.


--
-- Data for Name: Wishlist; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Wishlist" (id, user_id, sub_vendor_id, title, subtitle, status, rating, pricing, phone, note, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: budgets; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.budgets (id, user_id, category, expense_name, estimated_cost, final_cost, paid, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: checklists; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.checklists (id, "userId", text, category, "startDate", "dueDate", status, "createdAt", "updatedAt") FROM stdin;
2	1	Book Photographer	Photography gvbg	2025-08-12 05:30:00+05:30	2025-08-25 05:30:00+05:30	f	2025-09-10 15:55:03.586+05:30	2025-09-10 15:55:03.586+05:30
1	1	Book Photographer	Photography bfghbfgh	2025-08-12 05:30:00+05:30	2025-08-25 05:30:00+05:30	f	2025-09-10 15:53:14.323+05:30	2025-09-10 15:59:05.4+05:30
\.


--
-- Data for Name: einvite; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.einvite (id, name, card_type, thumbnail_url, background_url, label, default_text, x, y, font_size, color, font_family, "position", created_at, updated_at, deleted_at) FROM stdin;
1	Elegant Floral Invitation	Wedding E-Invitations	\N	\N	Bride & Groom Names	harshadngna ❤️ prinvfcbvfcvbfcbcess	120	250	18	#FF5733	Times New Roman	1	2025-09-09 17:33:58.54+05:30	2025-09-09 17:33:58.794652+05:30	\N
\.


--
-- Data for Name: faqs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.faqs (id, data, "createdAt", "updatedAt", question, answer, "isDeleted") FROM stdin;
\.


--
-- Data for Name: guest_list; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.guest_list (id, name, "group", status, type, menu, created_at, updated_at) FROM stdin;
1	Jane Doe	Bride Side	Attending	Adults	Vegan	2025-09-10 17:27:32.482+05:30	2025-09-10 17:31:55.101+05:30
2	gyatri	grrom Side	Pending	Adults	Vegetarian	2025-09-10 17:33:16.914+05:30	2025-09-10 17:33:16.914+05:30
3	gyatri	grrom Side	Attending	Adults	Vegan	2025-09-10 18:02:30.47+05:30	2025-09-10 18:03:23.359+05:30
\.


--
-- Data for Name: hero_sections; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hero_sections (id, title, subtitle, image, navbar_id, is_deleted, created_at, updated_at) FROM stdin;
1	Beautiful Wedding	Join us!	\N	1	f	2025-09-09 17:38:05.736+05:30	2025-09-09 17:38:05.736+05:30
\.


--
-- Data for Name: heroes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.heroes (id, title, sub_title, description, image, cta_text, cta_link, data, "isDeleted", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: messages; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.messages (id, "requestId", "senderId", "receiverId", message, read, "createdAt", "updatedAt") FROM stdin;
1	4	1	2	Can you share package details?	f	2025-09-10 11:16:49.067+05:30	2025-09-10 11:16:49.067+05:30
2	4	4	2	Can you share package details?	f	2025-09-10 11:17:11.157+05:30	2025-09-10 11:17:11.157+05:30
3	5	6	1	Can you share package details?	f	2025-09-10 11:22:48.378+05:30	2025-09-10 11:22:48.378+05:30
4	5	4	6	Can you share package details?	f	2025-09-10 11:24:52.187+05:30	2025-09-10 11:24:52.187+05:30
5	5	4	6	Can you share package details?	f	2025-09-10 11:29:18.951+05:30	2025-09-10 11:29:18.951+05:30
6	5	4	6	Can you share package details?	f	2025-09-10 11:33:56.173+05:30	2025-09-10 11:33:56.173+05:30
7	5	4	6	Can you share package details?	f	2025-09-10 11:39:05.893+05:30	2025-09-10 11:39:05.893+05:30
8	5	4	6	Can you share package details?	f	2025-09-10 11:41:30.779+05:30	2025-09-10 11:41:30.779+05:30
9	5	4	6	Can you share package details?	f	2025-09-10 11:45:32.701+05:30	2025-09-10 11:45:32.701+05:30
10	5	4	6	Can you share package details?	f	2025-09-11 11:32:13.342+05:30	2025-09-11 11:32:13.342+05:30
\.


--
-- Data for Name: navbars; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.navbars (id, title, url, type, is_deleted, created_at, updated_at) FROM stdin;
1	venues	/venues	venues	f	2025-09-09 17:37:59.996+05:30	2025-09-09 17:37:59.996+05:30
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.notifications (id, "userId", title, message, read, "createdAt", "updatedAt", type, payload) FROM stdin;
1	6	\N	\N	f	2025-09-10 11:45:32.757+05:30	2025-09-10 11:45:32.757+05:30	message	{"requestId":5,"messageId":9}
2	6	\N	\N	f	2025-09-11 11:32:13.408+05:30	2025-09-11 11:32:13.408+05:30	message	{"requestId":5,"messageId":10}
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.payments (id, "leadId", "userId", "vendorId", amount, status, "razorpayOrderId", "razorpayPaymentId", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: popular_venues; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.popular_venues (id, data, "createdAt", "updatedAt", title, image, city, "isDeleted") FROM stdin;
\.


--
-- Data for Name: realWeddingsblogs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."realWeddingsblogs" (id, title, slug, date, city, venues, bride, groom, story, events, vendors, gallery, highlights, credits, status, featured, images, "createdBy", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: real_weddings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.real_weddings (id, "userId", title, slug, date, city, venues, bride, groom, story, events, vendors, gallery, highlights, credits, featured, status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: request_pricings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.request_pricings (id, "userId", "vendorId", "firstName", "lastName", email, phone, "eventDate", message, status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: reset_passwords; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reset_passwords (id, "userId", "resetPasswordToken", "resetPasswordExpires", "isUsed", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: seating_plan; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.seating_plan (id, guest_id, table_number, seat_number, created_at, updated_at) FROM stdin;
1	1	\N	3	2025-09-10 18:15:20.35+05:30	2025-09-10 18:15:20.35+05:30
2	1	\N	3	2025-09-10 18:17:31.413+05:30	2025-09-10 18:17:31.413+05:30
\.


--
-- Data for Name: sub_vendors; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sub_vendors (id, category_id, status, vendor_type, name, slug, tagline, subtitle, description, email, rating, reviews_count, badges, media, contact, location, starting_price, price_unit, price_range, currency, deals, packages, capacity_min, capacity_max, rooms, car_parking, hall_types_note, indoor_outdoor, alcohol_policy, dj_policy, catering_policy, deco_policy, timing_open, timing_close, timing_last_entry, cancellation_policy, refund_policy, payment_terms, tnc, blackout_dates, available_slots, primary_cta, cta_phone, cta_url, auto_reply, is_featured, within_24hr_available, is_feature_available, sort_weight, tags, owner_id, notes, created_at, updated_at, deleted_at, vendors_category_id, vendor_user_id) FROM stdin;
1	2	active	vendor	Royal Banquet Hall	royal-banquet-hall2	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatridbachhav@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-09 17:35:53.784+05:30	2025-09-09 17:35:53.784+05:30	\N	\N	\N
2	2	active	vendor	Royal Banquet Hall	royal-banquet-hall3	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatridbachhav@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-09 17:35:59.857+05:30	2025-09-09 17:35:59.857+05:30	\N	\N	\N
4	2	active	vendor	Royal Banquet Hall	royal-banquet-hall4	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatridbachhav@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-09 18:25:33.532+05:30	2025-09-09 18:25:33.532+05:30	\N	\N	\N
6	2	active	vendor	Royal Banquet Hall	royal-banquet-hall	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatridbachhav@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-10 11:21:56.068+05:30	2025-09-10 11:21:56.068+05:30	\N	\N	\N
9	2	active	vendor	Royal Banquet Hall	royal-banquet-hall1	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 11:04:03.147+05:30	2025-09-11 11:04:03.147+05:30	\N	\N	\N
44	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-4	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 12:09:02.145+05:30	2025-09-11 12:09:02.145+05:30	\N	\N	\N
46	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-5	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 12:13:30.445+05:30	2025-09-11 12:13:30.445+05:30	\N	\N	\N
47	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-6	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 12:15:57.564+05:30	2025-09-11 12:15:57.564+05:30	\N	\N	\N
49	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-7	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 12:17:52.165+05:30	2025-09-11 12:17:52.165+05:30	\N	\N	\N
53	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-9	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 12:38:15.044+05:30	2025-09-11 12:38:15.044+05:30	\N	\N	12
55	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-0	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 16:29:19.493+05:30	2025-09-11 16:29:19.493+05:30	\N	\N	12
56	2	active	vendor	Royal Banquet Hall	royal-banquet-hall-2	Best Banquet in Mumbai	Luxury Wedding Venue	A premium banquet hall for weddings and parties.	gayatriuvidhate@gmail.com	4.5	10	{"popular": true, "verified": true}	{"video": {"url": "https://youtube.com/example", "type": "youtube", "thumbnail": ""}, "gallery": ["/uploads/subvendor/img1.jpg", "/uploads/subvendor/img2.jpg"], "view360": {"type": "pano", "modelUrl": "", "embedCode": "", "panoImage": ""}, "coverImage": "/uploads/subvendor/cover.jpg", "brochurePdf": "/uploads/subvendor/brochure.pdf"}	{"phone": "+91-9999999999", "website": "https://royalbanquet.com", "whatsapp": "+91-8888888888"}	{"city": "Mumbai", "state": "Maharashtra", "address": "Andheri West"}	25000.00	per day	{"max": 50000, "min": 20000}	INR	[{"title": "Summer Discount", "discount": "20%"}]	[{"price": 30000, "title": "Wedding Package"}]	100	500	20	50	Indoor + Outdoor available	both	allowed	allowed	in-house only	allowed	09:00:00	23:00:00	22:30:00	Full refund if cancelled 15 days before event.	Partial refund applicable.	{"advance": "50%", "balance": "50%"}	Terms and conditions apply.	{"2025-12-25 00:00:00+05:30","2025-12-31 00:00:00+05:30"}	[{"date": "2025-09-10", "slots": ["10AM-2PM", "6PM-10PM"]}]	enquire	+91-9999999999	https://royalbanquet.com/book	Thanks for enquiring! We will get back soon.	t	t	t	10	{wedding,banquet,luxury}	123	This is an internal note for admin.	2025-09-11 16:56:49.789+05:30	2025-09-11 16:56:49.789+05:30	\N	\N	13
\.


--
-- Data for Name: sub_venues; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sub_venues (id, venues_category_id, status, venue_type, name, slug, tagline, subtitle, description, rating, reviews_count, badges, media, contact, location, starting_price, price_unit, price_range, currency, deals, packages, capacity_min, capacity_max, rooms, car_parking, hall_types_note, indoor_outdoor, alcohol_policy, dj_policy, catering_policy, deco_policy, timing_open, timing_close, timing_last_entry, cancellation_policy, refund_policy, payment_terms, tnc, blackout_dates, available_slots, primary_cta, cta_phone, cta_url, auto_reply, is_featured, within_24hr_available, is_feature_available, sort_weight, tags, owner_id, notes, created_at, updated_at, deleted_at) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, name, email, password, phone, role, wedding_venue, country, city, wedding_date, google_id, otp, otp_expire, created_at, updated_at, is_verified, status, profile_image) FROM stdin;
1	Roshan	roshan@example.com	Roshan@123	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-10 15:20:54.786+05:30	2025-09-10 15:20:54.786+05:30	f	pending	\N
2	Roshan	gayatridbachhav@example.com	Roshan@123	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-11 09:57:11.565+05:30	2025-09-11 09:57:11.565+05:30	f	pending	\N
3	Roshan	gayatriuvidhate@gmail.com	Roshan@123	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-11 13:06:27.71+05:30	2025-09-11 13:06:27.71+05:30	f	pending	\N
4	Roshan	gayatriuvidhatefgd@gmail.com	$2b$10$K7hcDz1rwjngDhugh2hnDO9sicdSdSR3SLn7DF2E2vxHv0OAgxxJe	\N	user	\N	\N	\N	\N	\N	\N	\N	2025-09-11 16:15:26.981+05:30	2025-09-11 16:15:26.981+05:30	f	pending	\N
5	Gaytri	gayatridbachhav@gmail.com	$2b$10$.yGw8Tm5HfP2EwXcSpe3Puo6A8gWF9TT71u84yRv8MzLGbFo8D55G	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-11 16:18:34.61+05:30	2025-09-11 16:18:34.61+05:30	f	pending	\N
6	Gaytri	gayatrihghg@gmail.com	$2b$10$Rnmw73dn7idevfYh9ZxVme/2hGhaECbN1tAyTrdTAq/Imh4kxjXfS	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-12 10:49:24.963+05:30	2025-09-12 10:49:24.963+05:30	f	pending	\N
7	Gaytri	rutujaniphade15@gmail.com	$2b$10$rNjCTlenn2SNnUlSF2MfUu9iMU4Ya9U8jsvpFw6a9F.jt.y.Zx8Ky	9876553155	user	Royal Palace	India	Pune	2025-10-10	\N	\N	\N	2025-09-12 11:08:28.711+05:30	2025-09-12 11:08:28.711+05:30	f	pending	\N
\.


--
-- Data for Name: vendors_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.vendors_categories (id, section, image, category, created_at, updated_at) FROM stdin;
1	vendors	\N	pune\n	2025-09-09 19:01:51.618598+05:30	2025-09-09 19:01:51.618598+05:30
\.


--
-- Data for Name: venues_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.venues_categories (id, name, slug, description, created_at, updated_at, deleted_at) FROM stdin;
\.


--
-- Data for Name: wishlist; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.wishlist (id, user_id, sub_vendor_id, title, subtitle, status, rating, pricing, phone, note, created_at, updated_at) FROM stdin;
1	5	56	Luxury Wedding Hall	Ocean View	Evaluating	0	$5000	9876543210	Check availability for June 2025	2025-09-11 18:19:50.861+05:30	2025-09-11 18:19:50.861+05:30
2	5	56	Luxury Wedding hthytyHall	Ocean View	Evaluating	0	$5000	9876543210	Check availability for June 2025	2025-09-11 18:24:23.746+05:30	2025-09-11 18:24:23.746+05:30
\.


--
-- Name: Admins_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Admins_id_seq"', 5, true);


--
-- Name: Blogs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Blogs_id_seq"', 1, false);


--
-- Name: Bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Bookings_id_seq"', 1, false);


--
-- Name: Checklists_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Checklists_id_seq"', 2, true);


--
-- Name: InspirationTeasers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."InspirationTeasers_id_seq"', 1, false);


--
-- Name: Messages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Messages_id_seq"', 1, false);


--
-- Name: Notifications_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Notifications_id_seq"', 1, false);


--
-- Name: Payments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Payments_id_seq"', 1, false);


--
-- Name: PlanPerfectDay_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."PlanPerfectDay_id_seq"', 1, false);


--
-- Name: RealWeddingPhotos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."RealWeddingPhotos_id_seq"', 1, false);


--
-- Name: RequestPricings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."RequestPricings_id_seq"', 6, true);


--
-- Name: RequestReplies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."RequestReplies_id_seq"', 1, false);


--
-- Name: SubVendors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."SubVendors_id_seq"', 1, false);


--
-- Name: Users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Users_id_seq"', 1, false);


--
-- Name: Vendors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Vendors_id_seq"', 13, true);


--
-- Name: Wishlist_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Wishlist_id_seq"', 1, false);


--
-- Name: budgets_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.budgets_id_seq', 1, false);


--
-- Name: checklists_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.checklists_id_seq', 2, true);


--
-- Name: einvite_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.einvite_id_seq', 1, true);


--
-- Name: faqs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.faqs_id_seq', 1, false);


--
-- Name: guest_list_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.guest_list_id_seq', 3, true);


--
-- Name: hero_sections_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.hero_sections_id_seq', 1, true);


--
-- Name: heroes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.heroes_id_seq', 1, false);


--
-- Name: messages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.messages_id_seq', 10, true);


--
-- Name: navbars_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.navbars_id_seq', 1, true);


--
-- Name: notifications_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.notifications_id_seq', 2, true);


--
-- Name: payments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.payments_id_seq', 1, false);


--
-- Name: popular_venues_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.popular_venues_id_seq', 1, false);


--
-- Name: real_weddings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.real_weddings_id_seq', 1, false);


--
-- Name: request_pricings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.request_pricings_id_seq', 1, false);


--
-- Name: reset_passwords_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reset_passwords_id_seq', 1, false);


--
-- Name: seating_plan_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.seating_plan_id_seq', 2, true);


--
-- Name: sub_vendors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sub_vendors_id_seq', 56, true);


--
-- Name: sub_venues_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sub_venues_id_seq', 1, false);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 7, true);


--
-- Name: vendors_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.vendors_categories_id_seq', 1, true);


--
-- Name: venues_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.venues_categories_id_seq', 1, false);


--
-- Name: wishlist_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.wishlist_id_seq', 2, true);


--
-- Name: Admins Admins_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Admins"
    ADD CONSTRAINT "Admins_email_key" UNIQUE (email);


--
-- Name: Admins Admins_googleId_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Admins"
    ADD CONSTRAINT "Admins_googleId_key" UNIQUE ("googleId");


--
-- Name: Admins Admins_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Admins"
    ADD CONSTRAINT "Admins_pkey" PRIMARY KEY (id);


--
-- Name: Blogs Blogs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Blogs"
    ADD CONSTRAINT "Blogs_pkey" PRIMARY KEY (id);


--
-- Name: Bookings Bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_pkey" PRIMARY KEY (id);


--
-- Name: Checklists Checklists_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Checklists"
    ADD CONSTRAINT "Checklists_pkey" PRIMARY KEY (id);


--
-- Name: Heroes Heroes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Heroes"
    ADD CONSTRAINT "Heroes_pkey" PRIMARY KEY (id);


--
-- Name: InspirationTeasers InspirationTeasers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."InspirationTeasers"
    ADD CONSTRAINT "InspirationTeasers_pkey" PRIMARY KEY (id);


--
-- Name: Messages Messages_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Messages"
    ADD CONSTRAINT "Messages_pkey" PRIMARY KEY (id);


--
-- Name: Notifications Notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Notifications"
    ADD CONSTRAINT "Notifications_pkey" PRIMARY KEY (id);


--
-- Name: Payments Payments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payments"
    ADD CONSTRAINT "Payments_pkey" PRIMARY KEY (id);


--
-- Name: PlanPerfectDay PlanPerfectDay_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."PlanPerfectDay"
    ADD CONSTRAINT "PlanPerfectDay_pkey" PRIMARY KEY (id);


--
-- Name: RealWeddingPhotos RealWeddingPhotos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RealWeddingPhotos"
    ADD CONSTRAINT "RealWeddingPhotos_pkey" PRIMARY KEY (id);


--
-- Name: RequestPricings RequestPricings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequestPricings"
    ADD CONSTRAINT "RequestPricings_pkey" PRIMARY KEY (id);


--
-- Name: RequestReplies RequestReplies_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."RequestReplies"
    ADD CONSTRAINT "RequestReplies_pkey" PRIMARY KEY (id);


--
-- Name: SequelizeMeta SequelizeMeta_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SequelizeMeta"
    ADD CONSTRAINT "SequelizeMeta_pkey" PRIMARY KEY (name);


--
-- Name: SubVendors SubVendors_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."SubVendors"
    ADD CONSTRAINT "SubVendors_pkey" PRIMARY KEY (id);


--
-- Name: Users Users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_email_key" UNIQUE (email);


--
-- Name: Users Users_googleId_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_googleId_key" UNIQUE ("googleId");


--
-- Name: Users Users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_pkey" PRIMARY KEY (id);


--
-- Name: Vendors Vendors_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vendors"
    ADD CONSTRAINT "Vendors_email_key" UNIQUE (email);


--
-- Name: Vendors Vendors_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vendors"
    ADD CONSTRAINT "Vendors_pkey" PRIMARY KEY (id);


--
-- Name: Vendors Vendors_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vendors"
    ADD CONSTRAINT "Vendors_username_key" UNIQUE (username);


--
-- Name: Wishlist Wishlist_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Wishlist"
    ADD CONSTRAINT "Wishlist_pkey" PRIMARY KEY (id);


--
-- Name: budgets budgets_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budgets
    ADD CONSTRAINT budgets_pkey PRIMARY KEY (id);


--
-- Name: checklists checklists_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.checklists
    ADD CONSTRAINT checklists_pkey PRIMARY KEY (id);


--
-- Name: einvite einvite_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.einvite
    ADD CONSTRAINT einvite_pkey PRIMARY KEY (id);


--
-- Name: faqs faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faqs
    ADD CONSTRAINT faqs_pkey PRIMARY KEY (id);


--
-- Name: guest_list guest_list_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.guest_list
    ADD CONSTRAINT guest_list_pkey PRIMARY KEY (id);


--
-- Name: hero_sections hero_sections_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hero_sections
    ADD CONSTRAINT hero_sections_pkey PRIMARY KEY (id);


--
-- Name: heroes heroes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.heroes
    ADD CONSTRAINT heroes_pkey PRIMARY KEY (id);


--
-- Name: messages messages_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.messages
    ADD CONSTRAINT messages_pkey PRIMARY KEY (id);


--
-- Name: navbars navbars_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.navbars
    ADD CONSTRAINT navbars_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: payments payments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_pkey PRIMARY KEY (id);


--
-- Name: popular_venues popular_venues_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.popular_venues
    ADD CONSTRAINT popular_venues_pkey PRIMARY KEY (id);


--
-- Name: realWeddingsblogs realWeddingsblogs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."realWeddingsblogs"
    ADD CONSTRAINT "realWeddingsblogs_pkey" PRIMARY KEY (id);


--
-- Name: realWeddingsblogs realWeddingsblogs_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."realWeddingsblogs"
    ADD CONSTRAINT "realWeddingsblogs_slug_key" UNIQUE (slug);


--
-- Name: real_weddings real_weddings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.real_weddings
    ADD CONSTRAINT real_weddings_pkey PRIMARY KEY (id);


--
-- Name: real_weddings real_weddings_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.real_weddings
    ADD CONSTRAINT real_weddings_slug_key UNIQUE (slug);


--
-- Name: request_pricings request_pricings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.request_pricings
    ADD CONSTRAINT request_pricings_pkey PRIMARY KEY (id);


--
-- Name: reset_passwords reset_passwords_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reset_passwords
    ADD CONSTRAINT reset_passwords_pkey PRIMARY KEY (id);


--
-- Name: seating_plan seating_plan_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seating_plan
    ADD CONSTRAINT seating_plan_pkey PRIMARY KEY (id);


--
-- Name: sub_vendors sub_vendors_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_vendors
    ADD CONSTRAINT sub_vendors_pkey PRIMARY KEY (id);


--
-- Name: sub_vendors sub_vendors_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_vendors
    ADD CONSTRAINT sub_vendors_slug_key UNIQUE (slug);


--
-- Name: sub_venues sub_venues_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_venues
    ADD CONSTRAINT sub_venues_pkey PRIMARY KEY (id);


--
-- Name: sub_venues sub_venues_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_venues
    ADD CONSTRAINT sub_venues_slug_key UNIQUE (slug);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_google_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_google_id_key UNIQUE (google_id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: vendors_categories vendors_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendors_categories
    ADD CONSTRAINT vendors_categories_pkey PRIMARY KEY (id);


--
-- Name: venues_categories venues_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venues_categories
    ADD CONSTRAINT venues_categories_pkey PRIMARY KEY (id);


--
-- Name: venues_categories venues_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venues_categories
    ADD CONSTRAINT venues_categories_slug_key UNIQUE (slug);


--
-- Name: wishlist wishlist_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wishlist
    ADD CONSTRAINT wishlist_pkey PRIMARY KEY (id);


--
-- Name: idx_hero_sections_is_deleted; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_hero_sections_is_deleted ON public.hero_sections USING btree (is_deleted);


--
-- Name: idx_navbars_is_deleted; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_navbars_is_deleted ON public.navbars USING btree (is_deleted);


--
-- Name: idx_navbars_type; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_navbars_type ON public.navbars USING btree (type);


--
-- Name: idx_navbars_url; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_navbars_url ON public.navbars USING btree (url);


--
-- Name: idx_sub_vendors_vendor_user_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_sub_vendors_vendor_user_id ON public.sub_vendors USING btree (vendor_user_id);


--
-- Name: idx_sub_venues_venues_category_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_sub_venues_venues_category_id ON public.sub_venues USING btree (venues_category_id);


--
-- Name: vendors_categories_category_unique_for_vendors; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX vendors_categories_category_unique_for_vendors ON public.vendors_categories USING btree (category) WHERE (section = 'vendors'::public.enum_vendors_categories_section);


--
-- Name: vendors_categories_single_hero_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX vendors_categories_single_hero_idx ON public.vendors_categories USING btree (section) WHERE (section = 'hero'::public.enum_vendors_categories_section);


--
-- Name: Checklists Checklists_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Checklists"
    ADD CONSTRAINT "Checklists_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Messages Messages_receiverId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Messages"
    ADD CONSTRAINT "Messages_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES public."Users"(id) ON DELETE CASCADE;


--
-- Name: Messages Messages_requestId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Messages"
    ADD CONSTRAINT "Messages_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES public."RequestPricings"(id) ON DELETE CASCADE;


--
-- Name: Messages Messages_senderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Messages"
    ADD CONSTRAINT "Messages_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES public."Users"(id) ON DELETE CASCADE;


--
-- Name: budgets budgets_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.budgets
    ADD CONSTRAINT budgets_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: checklists checklists_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.checklists
    ADD CONSTRAINT "checklists_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: hero_sections hero_sections_navbar_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hero_sections
    ADD CONSTRAINT hero_sections_navbar_id_fkey FOREIGN KEY (navbar_id) REFERENCES public.navbars(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: real_weddings real_weddings_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.real_weddings
    ADD CONSTRAINT "real_weddings_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: seating_plan seating_plan_guest_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seating_plan
    ADD CONSTRAINT seating_plan_guest_id_fkey FOREIGN KEY (guest_id) REFERENCES public.guest_list(id) ON DELETE CASCADE;


--
-- Name: sub_vendors sub_vendors_vendor_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_vendors
    ADD CONSTRAINT sub_vendors_vendor_user_id_fkey FOREIGN KEY (vendor_user_id) REFERENCES public."Vendors"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: sub_vendors sub_vendors_vendors_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_vendors
    ADD CONSTRAINT sub_vendors_vendors_category_id_fkey FOREIGN KEY (vendors_category_id) REFERENCES public.vendors_categories(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: sub_venues sub_venues_venues_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_venues
    ADD CONSTRAINT sub_venues_venues_category_id_fkey FOREIGN KEY (venues_category_id) REFERENCES public.venues_categories(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: wishlist wishlist_sub_vendor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wishlist
    ADD CONSTRAINT wishlist_sub_vendor_id_fkey FOREIGN KEY (sub_vendor_id) REFERENCES public.sub_vendors(id) ON DELETE CASCADE;


--
-- Name: wishlist wishlist_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wishlist
    ADD CONSTRAINT wishlist_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict COHQjIpCoRxLIFoe6KmMLupaJcZLAbBeYDlUn6XixzjizeEkDGfui5weJFJC6ib

